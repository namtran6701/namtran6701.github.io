"""Prepare the shadcn preview files consumed by import-publisher-demos.mjs."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path, PurePosixPath
import posixpath
import re
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen

REGISTRY = "https://ui.shadcn.com/r/styles/new-york-v4/"
REVISION = "c666d3cf934de461faf5ebfb24717cf06ab3bbd5"
REPOSITORY = f"https://raw.githubusercontent.com/shadcn-ui/ui/{REVISION}/"
V4 = REPOSITORY + "apps/v4/"
REPO = Path(__file__).resolve().parents[1]


def read(url):
    request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(request, timeout=20) as response:
        return response.read().decode()


def read_if_present(url):
    try:
        return read(url)
    except HTTPError as error:
        if error.code != 404:
            raise
        return None


def save(root, path, content):
    file = root / path
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_text(content, encoding="utf-8")


def registry_preview(name):
    data = read_if_present(f"{REGISTRY}{name}.json")
    return name, json.loads(data) if data else {}


def prepare_registry(entries, output):
    candidates = {item["preview"].rsplit("/", 1)[1] for item in entries
                  if "/view/new-york-v4/" in item["preview"]}
    seen, index = set(), {}
    with ThreadPoolExecutor(max_workers=12) as workers:
        while candidates:
            next_batch = set()
            for name, data in workers.map(registry_preview, sorted(candidates)):
                seen.add(name)
                files = data.get("files", [])
                if files:
                    index[name] = [file["path"] for file in files]
                for file in files:
                    save(output, file["path"], file["content"])
                next_batch.update(item for item in data.get("registryDependencies", [])
                                  if re.fullmatch(r"[\w-]+", item))
            candidates = next_batch - seen
    save(output, "inventory.json", json.dumps(index))


def doc_preview(item):
    docs_path = item["preview"].split("/docs/", 1)[1]
    docs = read_if_present(f"{V4}content/docs/{docs_path}.mdx")
    match = re.search(r'<ComponentPreview[^>]*?name="([^"]+)', docs or "", re.S)
    if not match:
        return item["slug"], None
    return item["slug"], read_if_present(f"{V4}examples/radix/{match[1]}.tsx")


def dependencies(file, code):
    imports = re.findall(r'(?:from\s+|import\s*\(\s*|\bimport\s*)["\x27]([^"\x27]+)', code)
    for specifier in imports:
        if specifier.startswith("@/"):
            yield specifier[2:]
        if specifier.startswith("."):
            yield posixpath.normpath(str(PurePosixPath(file).parent / specifier))


def prepare_docs(entries, output):
    tree = json.loads(read(
        f"https://api.github.com/repos/shadcn-ui/ui/git/trees/{REVISION}?recursive=1"
    ))
    paths = {file["path"].removeprefix("apps/v4/") for file in tree["tree"]
             if file["type"] == "blob" and file["path"].startswith("apps/v4/")}
    if tree["truncated"]:
        raise ValueError("The shadcn source tree is incomplete")

    def resolve(file):
        source = file
        if match := re.fullmatch(r"styles/(radix|base)-[a-z]+/ui(?:-rtl)?/(.+)", file):
            base, component = match.groups()
            if component == "code-block":
                base = "radix"
            source = f"registry/bases/{base}/ui/{component}"
        for extension in ("", ".tsx", ".ts", ".css", ".json", "/index.ts", "/index.tsx"):
            if source + extension in paths:
                return file + extension, source + extension
        return None

    def fetch_dependency(pair):
        target, source = pair
        code = read(V4 + quote(source))
        save(output, target, code)
        return target, code

    index, queue, seen = {}, set(), set()
    all_docs = [item for item in entries if "/docs/" in item["preview"]]
    with ThreadPoolExecutor(max_workers=12) as workers:
        for slug, code in workers.map(doc_preview, all_docs):
            if not code:
                continue
            file = f"faithful/{slug}.tsx"
            if slug == "sidebar":
                example = "faithful/sidebar-example.tsx"
                save(output, example, code)
                queue.update(dependencies(example, code))
                code = '''import AppSidebar from "./sidebar-example";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/styles/radix-nova/ui/sidebar";
export default function SidebarDemo() {
  return <SidebarProvider className="min-h-60"><AppSidebar /><SidebarInset className="p-4"><SidebarTrigger /></SidebarInset></SidebarProvider>;
}
'''
            index[slug] = file
            save(output, file, code)
            queue.update(dependencies(file, code))

        while queue:
            needed = {pair for item in queue if (pair := resolve(item))
                      and not (output / pair[0]).exists()}
            seen.update(queue)
            queue = {item for target, code in workers.map(fetch_dependency, sorted(needed))
                     for item in dependencies(target, code)} - seen
    save(output, "doc-demos.json", json.dumps(index))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="directory for the source snapshot")
    output = parser.parse_args().output
    entries = [item for item in json.loads((REPO / "src/source-catalog.json").read_text())
               if item["source"] == "shadcn-ui" and item.get("preview")]
    prepare_registry(entries, output)
    prepare_docs(entries, output)
    save(output, "LICENSE", read(REPOSITORY + "LICENSE.md"))


if __name__ == "__main__":
    main()
