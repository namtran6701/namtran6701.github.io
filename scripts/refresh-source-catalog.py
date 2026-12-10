"""Refresh the gallery from the publishers' public web catalogs.

Run with Python 3 from the repository root. The gallery build uses the committed
snapshot and needs no publisher requests. No component code is copied here.
"""

import json
import re
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen

BEUI = "https://beui.dev"
BITS = "https://reactbits.dev"
BITS_VIDEO_SOUNDS = (
    "https://raw.githubusercontent.com/DavidHDev/react-bits/main/"
    "src/tools/sound-lab/sounds/video.js"
)
OPEN = "https://opensourceui.in"
GREAT = "https://www.great-ui.com"
SHADCN = "https://ui.shadcn.com"
LIBRARIES = "https://libraries.dev"
ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "src" / "source-catalog.json"
# Demos for these sources are written by hand; vendored sources are pruned by
# scripts/import-publisher-demos.mjs instead.
ORIGINAL_DEMOS = ROOT / "publisher-demos" / "original"


def fetch(url):
    request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(request, timeout=25) as response:
        return response.read().decode()


class PublicPage(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links = {}
        self.frames = set()
        self.images = set()
        self.posters = {}
        self.link = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a":
            self.link = (attrs.get("href", ""), [])
        if tag == "iframe" and attrs.get("src"):
            self.frames.add(attrs["src"])
        if tag == "img" and attrs.get("src"):
            self.images.add(attrs["src"])
        if tag == "video" and attrs.get("src") and attrs.get("poster"):
            self.posters[attrs["src"]] = attrs["poster"]

    def handle_data(self, data):
        if self.link and data.strip():
            self.link[1].append(data.strip())

    def handle_endtag(self, tag):
        if tag == "a" and self.link:
            href, parts = self.link
            if parts:
                self.links[href] = parts
            self.link = None


def page(url):
    return PublicPage(fetch(url))


def title(slug):
    return re.sub(r"\b(Ui|Ai|Otp|Id|Url)\b", lambda m: m[0].upper(),
                  slug.replace("-", " ").strip().title())


def key(value):
    return re.sub(r"[^a-z0-9]", "", value.lower())


def group(name, topic, default="layout"):
    if topic in ("Charts", "Chart", "Data Display", "Analytics"):
        return "data"
    if topic in ("AI agents", "AI & voice"):
        return "ai"
    if topic in ("Text animations", "Backgrounds", "Animations", "Sounds"):
        return "motion"
    if re.search(r"transition|reveal|parallax|marquee|scroll animation|scramble|theme (toggle|change)", name, re.I):
        return "motion"
    rules = {
        "forms": r"input|form|selector|select|date picker|checkbox|radio|slider|stepper|switch|upload|password|login|signup|combobox|calendar|questionnaire",
        "data": r"chart|graph|table|timeline|terminal|sparkline|meter|dashboard|heatmap|report|statistic|gauge",
        "navigation": r"menu|navigation|tabs|sidebar|dock|breadcrumb|paginat|toolbar|palette|link|action bar",
        "feedback": r"loader|load(ing|ers)|alert|toast|badge|status|progress|indicator|notification|tooltip|skeleton|empty|spinner|confirm|not found",
        "ai": r"\bagent\b|chat|assistant|voice|message|bot |thinking",
    }
    for name_group, pattern in rules.items():
        if re.search(pattern, f"{name} {topic}", re.I):
            return name_group
    return default


def entry(source, slug, name, url, topic, *, preview=None, image=None,
          install=None, kind="components", motion=False, default_group="layout",
          docs=None):
    result = {
        "source": source,
        "slug": slug,
        "title": name,
        "url": url,
        "topic": topic,
        "group": group(name, topic, default_group),
        "kind": kind,
    }
    for field, value in (("preview", preview), ("image", image),
                         ("install", install), ("motion", motion), ("docs", docs)):
        if value:
            result[field] = value
    return result


def shadcn_install(target):
    return f"npx shadcn@latest add {target}"


def beui_catalog():
    components = json.loads(fetch(f"{BEUI}/r"))["components"]
    registry = json.loads(fetch(f"{BEUI}/r/registry.json"))["items"]
    official = {item["name"]: item for item in registry if item["type"] != "registry:theme"}
    index = []
    for item in components:
        category = item["category"]
        topic = {
            "agents": "AI agents", "micro-interactions": "Micro-interactions",
        }.get(category, title(category))
        web_page = item["page_url"]
        variants = {v["install_slug"]: (v["name"], f'{web_page}/{v["slug"]}')
                    for v in item["variants"]}
        for name in item["install_slugs"]:
            label, url = variants.get(name, (item["name"], web_page))
            kind = (
                "charts" if category == "charts" else
                "sounds" if category == "sounds" else
                "blocks" if category == "blocks" or official[name]["type"] == "registry:block" else
                "components"
            )
            default = "motion" if category in ("motion", "micro-interactions") else "layout"
            index.append(entry(
                "beui", name, label, url, topic, preview=f"{url}#preview",
                image=f'{BEUI}/og/cards/component/{item["slug"]}.png' if name not in variants and category in ("agents", "motion", "blocks") else None,
                install=[shadcn_install(f"{BEUI}/r/{name}.json")], kind=kind,
                motion=category in ("motion", "micro-interactions"),
                default_group=default,
            ))
    if {item["slug"] for item in index} != official.keys():
        raise ValueError("beUI website and registry entries differ")
    return [item for item in index if item["topic"] != "Casino"]


def bits_catalog():
    index = page(f"{BITS}/get-started/index")
    registry = json.loads(fetch(f"{BITS}/r/registry.json"))["items"]
    variants = defaultdict(list)
    for item in registry:
        variants[key(re.sub(r"-(TS|JS)(-(TW|CSS))?$", "", item["name"]))].append(item["name"])
    topics = {
        "animations": "Animations", "micro": "Micro-interactions",
        "text-animations": "Text animations", "components": "Components",
        "backgrounds": "Backgrounds",
    }
    entries = []
    used = set()
    for path, label in index.links.items():
        match = re.fullmatch(r"/([-\w]+)/([-\w]+)", path)
        if not match or match[1] not in topics:
            continue
        family, slug = match.groups()
        variant_key = key(slug) if key(slug) in variants else key(" ".join(label))
        names = variants.get(variant_key, [])
        used.add(variant_key)
        names = sorted(names, key=lambda name: (not name.endswith("-TS-TW"), name))
        entries.append(entry(
            "react-bits", slug, " ".join(label), BITS + path, topics[family],
            preview=BITS + path, image=f"{BITS}/og{path}.jpg", motion=True,
            install=[shadcn_install(f"@react-bits/{name}") for name in names],
            default_group="layout" if family == "components" else "motion",
            docs={"Registry setup": f"{BITS}/get-started/installation"} if names else None,
        ))
    # The sound library shares one publisher preview. The remaining registry
    # extras have an install entry without a linked demo.
    video_sounds = {
        key("Sound" + sound_id)
        for sound_id in re.findall(
            r"\{\s*id:\s*['\"]([a-z0-9-]+)['\"]\s*,", fetch(BITS_VIDEO_SOUNDS)
        )
    }
    if not video_sounds:
        raise ValueError("React Bits video sound list is unavailable")
    for variant_key, names in variants.items():
        if variant_key in used or variant_key in video_sounds:
            continue
        names = sorted(names, key=lambda name: (not name.endswith("-TS-TW"), name))
        original = re.sub(r"-(TS|JS)(-(TW|CSS))?$", "", names[0])
        if original == "SoundEngine":
            continue
        if original.startswith("Sound"):
            readable = title(re.sub(r"(?<!^)(?=[A-Z])", "-", original[5:])) + " Sound"
            topic, kind = "Sounds", "sounds"
            url = f"{BITS}/tools/sound-lab"
        else:
            readable = " ".join(re.findall(r"[A-Z]?[a-z0-9]+|[A-Z]+(?=[A-Z]|$)", original))
            topic, kind = "Registry extras", "components"
            url = f"{BITS}/get-started/installation"
        entries.append(entry(
            "react-bits", f"registry-{variant_key}", readable, url, topic, kind=kind,
            install=[shadcn_install(f"@react-bits/{name}") for name in names],
            docs={"Registry setup": f"{BITS}/get-started/installation"},
        ))
    return entries


def open_catalog():
    index = page(f"{OPEN}/components")
    entries = []
    for path, label in index.links.items():
        if not re.fullmatch(r"/components/[-\w]+", path) or "/" not in label:
            continue
        separator = label.index("/")
        name = " ".join(label[1:separator]).removesuffix(" New")
        topic = label[separator + 1]
        if not name or not topic:
            continue
        topic = {"Calender": "Calendar", "Otp": "OTP",
                 "Background-gradient": "Gradient backgrounds",
                 "Background-pattern": "Pattern backgrounds"}.get(topic, topic)
        is_motion = topic in {"Carousels", "Dynamic Islands", "Underlines", "Loaders"} or "animated" in name.lower()
        entries.append(entry(
            "opensource-ui", path.split("/")[-1], name, f"{OPEN}{path}#preview", topic,
            kind="blocks" if topic in {"Sections", "Layouts", "Navbars", "Sidebars"} else "components",
            motion=is_motion,
        ))
    return entries


def great_catalog():
    registry = json.loads(fetch(f"{GREAT}/r/registry.json"))["items"]
    entries = []
    for item in registry:
        slug, name = item["name"], item["title"]
        url = f"{GREAT}/components/{slug}"
        topic = (
            "Page transitions" if "page-transition" in slug else
            "Theme transitions" if "theme" in slug else
            "Text & scroll effects" if re.search(r"reveal|text|scroll|fly-in|quote", slug) else
            "Components"
        )
        entries.append(entry(
            "great-ui", slug, name, url, topic, preview=url, motion=True,
            default_group="motion" if topic != "Components" else "layout",
            install=[shadcn_install(f"{GREAT}/r/{slug}.json")],
        ))
    return entries


def shadcn_catalog():
    base_index = page(f"{SHADCN}/docs/components")
    links = [
        ("Base UI", "base", base_index),
        ("React Aria", "aria", page(f"{SHADCN}/docs/components/aria/accordion")),
        ("Radix", "radix", page(f"{SHADCN}/docs/components/radix/accordion")),
    ]
    components = defaultdict(dict)
    names = {}
    for library, prefix, index in links:
        for path, label in index.links.items():
            if re.fullmatch(rf"/docs/components/{prefix}/[-\w]+", path):
                slug = path.rsplit("/", 1)[-1]
                components[slug][library] = SHADCN + path
                if slug not in names:
                    names[slug] = " ".join(label).removesuffix(" New")

    examples = json.loads(fetch(
        "https://api.github.com/repos/shadcn-ui/ui/contents/apps/v4/registry/new-york-v4/examples"
    ))
    demo_names = {example["name"].removesuffix(".tsx") for example in examples}
    demo_aliases = {"typography": "typography-h1"}
    guide_only = {"date-picker", "data-table", "toast", "typography"}
    entries = []
    for slug, docs in components.items():
        url = docs.get("Radix", next(iter(docs.values())))
        demo = demo_aliases.get(slug, f"{slug}-demo")
        kind = "charts" if slug == "chart" else "components"
        entries.append(entry(
            "shadcn-ui", slug, names[slug], url, "Chart" if kind == "charts" else "Components",
            preview=f"{SHADCN}/view/new-york-v4/{demo}" if "Radix" in docs and demo in demo_names else url,
            install=[shadcn_install(slug)] if slug not in guide_only else None,
            kind=kind, docs=docs if len(docs) > 1 else None,
        ))

    radix_index = links[-1][2]
    for path, label in radix_index.links.items():
        if match := re.fullmatch(r"/docs/ai-elements/radix/([-\w]+)", path):
            slug = match[1]
            url = SHADCN + path
            docs = {library: f"{SHADCN}/docs/ai-elements/{prefix}/{slug}"
                    for library, prefix, _ in links}
            entries.append(entry(
                "shadcn-ui", f"ai-{slug}", " ".join(label), url, "AI agents",
                preview=url, kind="blocks", docs=docs,
            ))
        elif match := re.fullmatch(r"/docs/utils/([-\w]+)", path):
            url = SHADCN + path
            entries.append(entry(
                "shadcn-ui", f"util-{match[1]}", title(match[1]), url, "Animations",
                preview=url, motion=True,
            ))

    sets = [
        ("/blocks", "Blocks", "blocks"), ("/blocks/sidebar", "Sidebar layouts", "blocks"),
        ("/blocks/login", "Login layouts", "blocks"), ("/blocks/signup", "Signup layouts", "blocks"),
    ] + [(f"/charts/{name}", f"{title(name)} charts", "charts")
         for name in ("area", "bar", "line", "pie", "radar", "radial", "tooltip")]
    existing = set(components)
    with ThreadPoolExecutor(max_workers=8) as pool:
        pages = pool.map(page, (SHADCN + path for path, _, _ in sets))
        for (path, topic, kind), index in zip(sets, pages):
            for frame in sorted(index.frames):
                if not frame.startswith("/view/new-york-v4/"):
                    continue
                slug = frame.split("/")[-1]
                if slug in existing:
                    continue
                existing.add(slug)
                label = title(slug.removeprefix("chart-"))
                image = next((img.split("url=%2F", 1)[-1].split("&", 1)[0]
                              for img in index.images
                              if f"%2F{slug}-light.png" in img), None)
                if image:
                    image = f"{SHADCN}/{image.replace('%2F', '/')}"
                docs_url = SHADCN + path
                if kind == "blocks":
                    name, _, _ = slug.rpartition("-")
                    if name in {"login", "sidebar", "signup"}:
                        docs_url = f"{SHADCN}/blocks/{name}"
                        topic = f"{title(name)} layouts"
                else:
                    topic = f"{title(path.split('/')[-1])} charts"
                    label = f"{label} chart" if not label.lower().startswith("tooltip") else label
                entries.append(entry(
                    "shadcn-ui", slug, label, docs_url, topic, preview=SHADCN + frame,
                    image=image, install=[shadcn_install(slug)], kind=kind,
                    default_group="data" if kind == "charts" else "layout",
                ))
    return entries


def libraries_catalog():
    index = page(LIBRARIES)
    products = [
        ("beam", "Border Beam", "border-beam", "beam"),
        ("orbs", "Thinking Orbs", "thinking-orbs", "orb"),
        ("gooey", "Liquid Gooey", "liquid-gooey", "gooey"),
        ("metal", "Metal FX", "metal-fx", "metal"),
        ("image", "Image FX", "img-fx", "image"),
        ("voice", "Voice Glow", "voice-glow", "voice"),
        ("voice-ring", "Voice Ring", "voice-ring", "voice-ring"),
        ("waves", "Distortion Waves", "distortion-waves", "waves"),
        ("bots", "Bot Avatars", "bot-avatars", "bots"),
        ("magnetic", "Magnetic UI", None, None),
        ("voice-position", "Voice Position", None, None),
        ("mood-recognition", "Mood Recognition", None, None),
    ]
    entries = []
    for path, name, package, asset in products:
        poster = next((v for k, v in index.posters.items()
                       if asset and re.search(rf"/{asset}-main-card[.-]", k)), None)
        url = f"{LIBRARIES}/{path}.html"
        topic = "Models" if not package else "AI & voice" if path in {"orbs", "voice", "voice-ring", "bots"} else "Visual effects"
        entries.append(entry(
            "libraries-dev", path, name, url, topic,
            preview=url, image=urljoin(LIBRARIES, poster) if poster else None,
            install=[f"npm install {package}"] if package else None,
            kind="models" if not package else "components", motion=bool(package),
            default_group="ai" if not package else "motion",
        ))
    return entries


def refresh():
    readers = [beui_catalog, bits_catalog, open_catalog, great_catalog,
               shadcn_catalog, libraries_catalog]
    with ThreadPoolExecutor(max_workers=len(readers)) as pool:
        entries = [item for result in pool.map(lambda read: read(), readers) for item in result]
    ids = {(item["source"], item["slug"]) for item in entries}
    counts = Counter(item["source"] for item in entries)
    minimum = {"beui": 200, "react-bits": 200, "opensource-ui": 190,
               "great-ui": 45, "shadcn-ui": 140, "libraries-dev": 12}
    if len(ids) != len(entries) or any(counts[source] < size for source, size in minimum.items()):
        raise ValueError(f"Public catalogs did not pass coverage checks. Counts: {dict(counts)}")
    permitted = {urlsplit(url).netloc for url in (BEUI, BITS, OPEN, GREAT, SHADCN, LIBRARIES)}
    for item in entries:
        for url in [item["url"], item.get("preview"), item.get("image"), *item.get("docs", {}).values()]:
            if url and (urlsplit(url).scheme != "https" or urlsplit(url).netloc not in permitted):
                raise ValueError(f"Unexpected publisher URL: {url}")
        for command in item.get("install", []):
            if not re.fullmatch(r"(npx shadcn@latest add |npm install )[-:/@.\w]+", command, re.ASCII):
                raise ValueError(f'Invalid install target for {item["slug"]}')
    # The gallery lists only designs that run live in it, and no sounds.
    entries = [
        item for item in entries
        if item["kind"] != "sounds"
        and (not (ORIGINAL_DEMOS / item["source"]).is_dir()
             or (ORIGINAL_DEMOS / item["source"] / "entries" / f'{item["slug"]}.tsx').is_file())
    ]
    counts = Counter(item["source"] for item in entries)
    entries.sort(key=lambda item: (item["source"], item["title"].casefold(), item["slug"]))
    snapshot = ",\n".join("  " + json.dumps(item, ensure_ascii=False) for item in entries)
    OUTPUT.write_text(f"[\n{snapshot}\n]\n", encoding="utf-8")
    print(f"{len(entries)} designs", dict(counts))


if __name__ == "__main__":
    refresh()
