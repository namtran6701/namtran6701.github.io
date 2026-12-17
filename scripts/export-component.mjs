// Export a design as copyable source: every local file it needs, gallery shims
// swapped for real imports, and the npm packages it uses.
// Usage: node scripts/export-component.mjs <slug> [out-dir]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "@babel/parser";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const library = path.join(root, "collection/library");
const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8"),
);
const versions = { ...pkg.devDependencies, ...pkg.dependencies };

// Gallery shims: either a real package or a helper file shipped with the export.
const shims = {
  "framework-shims.tsx": { file: "lib/nam-utils.tsx" },
  "icon-shim.tsx": { file: "lib/icon-placeholder.tsx" },
  "radix-shims.tsx": { pkg: "radix-ui" },
  "drawer-shim.tsx": { pkg: "vaul" },
};

const helpers = {
  "lib/nam-utils.tsx": `import type { ComponentProps } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export { createPortal } from "react-dom";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ImageProps = Omit<ComponentProps<"img">, "src"> & {
  src?: string | { src: string };
  fill?: boolean;
  priority?: boolean;
  preload?: boolean;
  unoptimized?: boolean;
  quality?: number;
};

// Plain <img> with the next/image props these components pass.
export function PreviewImage({
  src,
  fill,
  style,
  priority,
  preload,
  unoptimized: _unoptimized,
  quality: _quality,
  alt = "",
  ...props
}: ImageProps) {
  return (
    <img
      {...props}
      alt={alt}
      src={typeof src === "object" ? src.src : src}
      loading={priority || preload ? "eager" : (props.loading ?? "lazy")}
      style={
        fill
          ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style }
          : style
      }
    />
  );
}

export function PreviewLink(props: ComponentProps<"a">) {
  return <a {...props} />;
}
`,
  "lib/icon-placeholder.tsx": fs.readFileSync(
    path.join(root, "collection/icon-shim.tsx"),
    "utf8",
  ),
};
const helperDeps = {
  "lib/nam-utils.tsx": ["react", "react-dom", "clsx", "tailwind-merge"],
  "lib/icon-placeholder.tsx": ["react", "lucide-react"],
};

const demoPath = /(^|\/)(entries|demo|previews)\//;

const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
// One stylesheet for every design: Tailwind, the shared tokens, and the
// animation and core component classes the gallery uses.
const stylesheet = `/* Import once from your app's global CSS. Core components also need
   class="style-rhea" on an ancestor, such as <body>. */
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

${read("collection/theme.css")}
${read("collection/source-animation.css")}
${read("collection/core-style.css")}`;
const stylesheetDeps = ["tailwindcss", "tw-animate-css", "shadcn"];

function resolveLocal(from, spec) {
  const base = path.resolve(path.dirname(from), spec);
  for (const candidate of [
    base,
    `${base}.tsx`,
    `${base}.ts`,
    path.join(base, "index.tsx"),
    path.join(base, "index.ts"),
  ])
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile())
      return candidate;
  return null;
}

function packageName(spec) {
  const parts = spec.split("/");
  return spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

function specifiers(source) {
  const found = [];
  const ast = parse(source, {
    sourceType: "module",
    plugins: ["typescript", "jsx"],
  });
  const visit = (node) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) return node.forEach(visit);
    if (
      (node.type === "ImportDeclaration" ||
        node.type === "ExportNamedDeclaration" ||
        node.type === "ExportAllDeclaration") &&
      node.source
    )
      found.push(
        Object.assign(node.source, {
          typeOnly: node.importKind === "type" || node.exportKind === "type",
        }),
      );
    if (
      node.type === "ImportExpression" &&
      node.source.type === "StringLiteral"
    )
      found.push(node.source);
    if (
      node.type === "CallExpression" &&
      node.callee.type === "Import" &&
      node.arguments[0]?.type === "StringLiteral"
    )
      found.push(node.arguments[0]);
    for (const [key, child] of Object.entries(node))
      if (key !== "loc" && key !== "start" && key !== "end") visit(child);
  };
  visit(ast.program);
  return found;
}

export function findEntry(slug) {
  for (const pack of fs.readdirSync(library)) {
    const file = path.join(library, pack, "entries", `${slug}.tsx`);
    if (fs.existsSync(file)) return { pack, file };
  }
  return null;
}

export function exportComponent(slug) {
  const entry = findEntry(slug);
  if (entry) {
    // Some collection entries only render a registry component's gallery preview.
    const alias = fs
      .readFileSync(entry.file, "utf8")
      .match(/<WorkbenchPreview[^>]*name="([^"]+)"/)?.[1];
    return alias
      ? { ...exportRegistry(alias), slug }
      : exportCollection(slug, entry);
  }
  if (fs.existsSync(path.join(root, "public/r", `${slug}.json`)))
    return exportRegistry(slug);
  throw new Error(`No design named "${slug}".`);
}

function exportRegistry(name) {
  const item = JSON.parse(read(`public/r/${name}.json`));
  if (!item.files?.length) throw new Error(`"${name}" has no source files.`);
  // Registry dependencies may pin a range, as in "name@^1.2".
  const pinned = Object.fromEntries(
    (item.dependencies ?? []).map((dep) => {
      const at = dep.lastIndexOf("@");
      return at > 0 ? [dep.slice(0, at), dep.slice(at + 1)] : [dep, null];
    }),
  );
  const deps = new Set(Object.keys(pinned));
  for (const file of item.files)
    for (const { value } of specifiers(file.content))
      if (!value.startsWith(".")) deps.add(packageName(value));
  return finish({
    slug: name,
    entry: item.files[0].path,
    files: item.files.map((file) => [file.path, file.content]),
    deps,
    pinned,
    problems: [],
  });
}

function finish({ slug, entry, files, deps, pinned = {}, problems }) {
  stylesheetDeps.forEach((name) => deps.add(name));
  deps.delete("react/jsx-runtime");
  return {
    slug,
    entry,
    files: [
      ...files.map(([file, content]) => ({
        path: file,
        role: demoPath.test(file) ? "demo" : "component",
        content,
      })),
      { path: "styles/nam.css", role: "style", content: stylesheet },
    ],
    dependencies: Object.fromEntries(
      [...deps]
        .sort()
        .map((name) => [name, pinned[name] ?? versions[name] ?? null]),
    ),
    problems,
  };
}

function exportCollection(slug, entry) {
  const packRoot = path.join(library, entry.pack);
  const files = new Map();
  const deps = new Set();
  const problems = [];
  const queue = [entry.file];
  const out = (file) => path.relative(packRoot, file).split(path.sep).join("/");

  while (queue.length) {
    const file = queue.shift();
    if (files.has(out(file))) continue;
    let source = fs.readFileSync(file, "utf8");
    if (!/\.(tsx?|jsx?)$/.test(file)) {
      files.set(out(file), source);
      continue;
    }
    // Replace from the end so earlier offsets stay valid.
    const edits = [];
    for (const node of specifiers(source)) {
      const spec = node.value;
      // "@/" points at the pack root; ship the file and import it relatively.
      const alias =
        spec.startsWith("@/") &&
        resolveLocal(path.join(packRoot, "index"), `./${spec.slice(2)}`);
      if (alias) {
        let relative = path.posix.relative(
          path.posix.dirname(out(file)),
          out(alias).replace(/\.tsx?$/, ""),
        );
        if (!relative.startsWith(".")) relative = `./${relative}`;
        edits.push([node.start, node.end, JSON.stringify(relative)]);
        queue.push(alias);
        continue;
      }
      // A type-only import is erased at build time, so a missing one is harmless.
      if (!spec.startsWith(".")) {
        if (!spec.startsWith("@/")) deps.add(packageName(spec));
        else if (!node.typeOnly)
          problems.push(`${out(file)}: alias import "${spec}"`);
        continue;
      }
      const target = resolveLocal(file, spec);
      if (!target) {
        if (!node.typeOnly) problems.push(`${out(file)}: missing "${spec}"`);
        continue;
      }
      const shim = shims[path.basename(target)];
      if (shim && path.dirname(target) === path.join(root, "collection")) {
        let replacement = shim.pkg;
        if (shim.file) {
          files.set(shim.file, helpers[shim.file]);
          helperDeps[shim.file].forEach((name) => deps.add(name));
          replacement = path.posix.relative(
            path.posix.dirname(out(file)),
            shim.file.replace(/\.tsx$/, ""),
          );
          if (!replacement.startsWith(".")) replacement = `./${replacement}`;
        } else deps.add(shim.pkg);
        edits.push([node.start, node.end, JSON.stringify(replacement)]);
        continue;
      }
      if (!target.startsWith(packRoot + path.sep)) {
        problems.push(
          `${out(file)}: depends on gallery file ${path.relative(root, target)}`,
        );
        continue;
      }
      queue.push(target);
      // TypeScript rejects .ts and .tsx import paths unless an app opts in.
      const bare = spec.replace(/\.tsx?$/, "");
      if (bare === spec) continue;
      if (resolveLocal(file, bare) !== target)
        problems.push(`${out(file)}: "${spec}" is ambiguous without extension`);
      edits.push([node.start, node.end, JSON.stringify(bare)]);
    }
    for (const [start, end, text] of edits.sort((a, b) => b[0] - a[0]))
      source = source.slice(0, start) + text + source.slice(end);
    files.set(out(file), source);
  }

  return finish({
    slug,
    entry: out(entry.file),
    files: [...files],
    deps,
    problems,
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [slug, outDir] = process.argv.slice(2);
  if (!slug) throw new Error("Usage: export-component.mjs <slug> [out-dir]");
  const result = exportComponent(slug);
  if (outDir) {
    for (const file of result.files) {
      const target = path.join(outDir, file.path);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, file.content);
    }
  }
  const { files, ...summary } = result;
  console.log(
    JSON.stringify(
      { ...summary, files: files.map(({ path, role }) => ({ path, role })) },
      null,
      2,
    ),
  );
}
