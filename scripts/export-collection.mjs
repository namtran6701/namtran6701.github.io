import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { parse } from "@babel/parser";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const catalog = JSON.parse(read("src/source-catalog.json"));
const versions = JSON.parse(read("package.json")).dependencies;
const library = "collection/library/";
const styles = ["collection/core-style.css", "collection/source-animation.css"];

function write(dir, file, content) {
  const dest = path.join(dir, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, content);
}

function walk(node, visit) {
  if (!node || typeof node !== "object") return;
  visit(node);
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach((child) => walk(child, visit));
    else if (value?.type) walk(value, visit);
  }
}

function localFile(file, spec) {
  const base = path.join(path.dirname(file), spec);
  return [
    base,
    ...[".ts", ".tsx", "/index.ts", "/index.tsx"].map((s) => base + s),
  ].find((name) =>
    fs.statSync(path.join(root, name), { throwIfNoEntry: false })?.isFile(),
  );
}

const framework = read("collection/framework-shims.tsx");
const support = {
  cn:
    'import { clsx, type ClassValue } from "clsx";\nimport { twMerge } from "tailwind-merge";\n' +
    framework.slice(
      framework.indexOf("export function cn"),
      framework.indexOf("function DemoPortal("),
    ),
  PreviewImage:
    'import type { ComponentProps } from "react";\n' +
    framework.slice(
      framework.indexOf("type ImageProps"),
      framework.indexOf("export function PreviewLink"),
    ),
  PreviewLink:
    'import type { ComponentProps } from "react";\n' +
    framework.slice(framework.indexOf("export function PreviewLink")),
};

export function exportComponent(slug) {
  const item = catalog.find((entry) => entry.slug === slug);
  if (!item) throw Error("Unknown collection slug: " + slug);
  const demo = library + item.pack + "/entries/" + slug + ".tsx";
  const files = new Map();
  const dependencies = { react: versions.react };
  const issues = new Set();
  const components = new Set();
  const shims = new Set();

  function visit(file, input = read(file)) {
    if (files.has(file)) return;
    files.set(file, input);
    if (!/\.tsx?$/.test(file)) return;
    const ast = parse(input, {
      sourceType: "module",
      plugins: ["jsx", "typescript"],
      createImportExpressions: true,
    });
    const edits = [];
    const icons = new Set();
    let iconImport;
    function dependency(spec) {
      const name = spec
        .split("/")
        .slice(0, spec.startsWith("@") ? 2 : 1)
        .join("/");
      if (!versions[name]) issues.add("Undeclared package: " + name);
      else dependencies[name] = versions[name];
    }
    walk(ast.program, (node) => {
      if (
        node.type === "JSXOpeningElement" &&
        node.name.name === "IconPlaceholder"
      ) {
        const icon = node.attributes.find((a) => a.name?.name === "lucide")
          ?.value?.value;
        if (!icon || !node.selfClosing)
          throw Error("Unsupported icon in " + file);
        icons.add(icon);
        edits.push([
          node.name.start,
          node.name.end,
          icon + ' aria-hidden="true"',
        ]);
        for (const a of node.attributes) {
          if (
            ["lucide", "tabler", "hugeicons", "phosphor", "remixicon"].includes(
              a.name?.name,
            )
          )
            edits.push([a.start, a.end, ""]);
        }
      }
      const literal =
        node.source ?? (node.type === "TSImportType" ? node.argument : null);
      if (literal?.type !== "StringLiteral") return;
      let spec = literal.value;
      if (spec.startsWith("@/")) {
        const aliased = path.join(library, item.pack, spec.slice(2));
        spec = path.relative(path.dirname(file), aliased);
        if (!spec.startsWith(".")) spec = "./" + spec;
        edits.push([literal.start, literal.end, JSON.stringify(spec)]);
      }
      if (!spec.startsWith(".")) return dependency(spec);
      const target = localFile(file, spec);
      if (!target)
        return issues.add("Missing local import: " + file + " -> " + spec);
      if (target.startsWith(library)) {
        if (
          /\/(components|ui)\//.test(target) &&
          !/\/previews?\/|\.preview\./.test(target) &&
          /\.tsx$/.test(target) &&
          !/\/(components|ui)\//.test(
            file.replace(/\/components\/previews\//, "/demo/"),
          )
        )
          components.add(target);
        visit(target);
        return;
      }
      if (
        !/^collection\/(framework-shims|radix-shims|drawer-shim|icon-shim)\.tsx$/.test(
          target,
        )
      ) {
        issues.add("External gallery file: " + target);
        return;
      }
      shims.add(target);
      let replacement;
      if (target.endsWith("/framework-shims.tsx")) {
        const names = node.specifiers.map((s) => s.imported?.name);
        if (names.length !== 1)
          throw Error("Unsupported framework import in " + file);
        const [name] = names;
        if (name === "createPortal") replacement = "react-dom";
        else {
          if (!support[name])
            throw Error("Unsupported framework helper: " + name);
          const helper = "support/" + name + ".tsx";
          visit(helper, support[name]);
          replacement = path.relative(path.dirname(file), helper);
        }
      } else if (target.endsWith("/icon-shim.tsx")) {
        iconImport = node;
        dependency("lucide-react");
        return;
      } else
        replacement = target.endsWith("/drawer-shim.tsx") ? "vaul" : "radix-ui";
      edits.push([literal.start, literal.end, JSON.stringify(replacement)]);
      if (!replacement.startsWith(".")) dependency(replacement);
    });
    if (iconImport)
      edits.push([
        iconImport.start,
        iconImport.end,
        "import { " + [...icons].join(", ") + ' } from "lucide-react";',
      ]);
    for (const [start, end, value] of edits.sort((a, b) => b[0] - a[0]))
      input = input.slice(0, start) + value + input.slice(end);
    files.set(file, input);
  }
  visit(demo);
  const manifest = {
    slug,
    demo,
    componentCandidates: [...components].sort(),
    dependencies,
    shimsReplaced: [...shims].sort(),
    issues: [...issues].sort(),
    styles: item.pack === "core" ? styles : [styles[1]],
    styleContext:
      item.pack === "core"
        ? "Tailwind v4, shadcn theme and .style-rhea ancestor"
        : "Tailwind v4 and theme tokens",
  };
  for (const file of manifest.styles) files.set(file, read(file));
  return { files, manifest };
}

function save(dir, result) {
  for (const [file, content] of result.files) write(dir, file, content);
  write(
    dir,
    "package.json",
    JSON.stringify(
      {
        private: true,
        type: "module",
        dependencies: result.manifest.dependencies,
      },
      null,
      2,
    ),
  );
  write(dir, "export.json", JSON.stringify(result.manifest, null, 2));
  write(dir, "THIRD_PARTY_NOTICES", read("THIRD_PARTY_NOTICES"));
  write(dir, "LICENSE", read("LICENSE"));
}

function audit() {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "collection-audit-"));
  const rows = [];
  try {
    for (let start = 0; start < catalog.length; start += 32) {
      const batch = fs.mkdtempSync(path.join(scratch, "batch-"));
      for (const { slug, pack } of catalog.slice(start, start + 32)) {
        const { files, manifest } = exportComponent(slug);
        const dir = path.join(batch, slug);
        for (const [file, source] of files) {
          // Exercise the consumer's type checker even for vendored files with checking disabled.
          write(
            dir,
            file,
            source.replace(/^[ \t]*\/\/[ \t]*@ts-nocheck[^\n]*/gm, ""),
          );
        }
        for (const name of [
          ...Object.keys(manifest.dependencies),
          "@types/react",
          "@types/react-dom",
          "csstype",
        ]) {
          const link = path.join(dir, "node_modules", name);
          fs.mkdirSync(path.dirname(link), { recursive: true });
          fs.symlinkSync(path.join(root, "node_modules", name), link, "dir");
        }
        write(dir, "css.d.ts", 'declare module "*.css" {}\n');
        rows.push({
          slug,
          pack,
          sourceFiles: files.size - manifest.styles.length,
          componentCandidates: manifest.componentCandidates,
          shims: manifest.shimsReplaced,
          issues: manifest.issues,
          diagnostics: [],
        });
      }
      write(
        batch,
        "tsconfig.json",
        JSON.stringify({
          compilerOptions: {
            target: "ES2022",
            module: "ESNext",
            moduleResolution: "Bundler",
            jsx: "react-jsx",
            allowImportingTsExtensions: true,
            noEmit: true,
            strict: true,
            skipLibCheck: true,
            types: [],
            resolveJsonModule: true,
          },
          include: ["*/**/*.ts", "*/**/*.tsx"],
          exclude: ["**/node_modules"],
        }),
      );
      const run = spawnSync(
        path.join(root, "node_modules/.bin/tsc"),
        ["-p", ".", "--pretty", "false"],
        { cwd: batch, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
      );
      if (run.error || run.signal || run.stderr)
        throw Error(run.error || run.stderr || run.signal);
      let last;
      for (const line of run.stdout.trimEnd().split(/\r?\n/).filter(Boolean)) {
        const match = /^([^/]+)\/(.+?\(\d+,\d+\): error TS\d+: .*)/.exec(line);
        if (match) {
          last = rows.find((r) => r.slug === match[1]);
          if (!last) throw Error(line);
          last.diagnostics.push(match[2]);
        } else if (/^\s/.test(line) && last)
          last.diagnostics[last.diagnostics.length - 1] += "\n" + line;
        else throw Error(line);
      }
      if (run.status && !last) throw Error("Compiler failed: " + run.status);
      fs.rmSync(batch, { recursive: true });
    }
    return rows;
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const [slug, dest] = process.argv.slice(2);
  if (slug === "--audit") console.log(JSON.stringify(audit(), null, 2));
  else if (slug && dest) {
    const result = exportComponent(slug);
    fs.mkdirSync(dest); // Require a fresh destination to prevent mixing exports.
    save(dest, result);
    console.log(JSON.stringify(result.manifest, null, 2));
  } else
    throw Error(
      "Usage: node scripts/export-collection.mjs <slug> <new-directory> | --audit",
    );
}
