// Generate registry-collection.json and its sources from every collection
// design, using the same export as the gallery's copy button. Runs after the
// main registry build, since designs that wrap a registry component read
// public/r. Output is built with: shadcn build registry-collection.json
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import { exportComponent } from "./export-component.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = "registry-collection";
const baseUrl = "https://namtran6701.github.io/r";
const stylesName = "nam-collection-styles";
const catalog = JSON.parse(
  fs.readFileSync(path.join(root, "src/source-catalog.json"), "utf8"),
);

// MIT notices by pack, so each installed design carries its license.
const notices = Object.fromEntries(
  fs
    .readFileSync(path.join(root, "THIRD_PARTY_NOTICES"), "utf8")
    .split(/^-{20,}$/m)
    .slice(1)
    .map((section) => section.trim())
    .map((section) => [
      section.match(/^collection\/library\/([^/\s]+)/)[1],
      section,
    ]),
);

// React is already in any project that installs these.
const preinstalled = new Set(["react", "react-dom"]);
const dependencyList = (deps) =>
  Object.entries(deps)
    .filter(([name]) => !preinstalled.has(name))
    .map(([name, version]) => (version ? `${name}@${version}` : name));

// shadcn add strips every class matching \bcn-[a-z-]+\b on install, and the
// core stylesheet styles components through those classes. Rename them so
// they survive.
const keepClasses = (content) =>
  content.replace(/(?<![\w-])cn-(?=[a-z])/g, "nam-");

// Core designs use accent as shadcn does, for a subtle fill. In nam-theme it is
// the blue tint, so point them at muted, which is the fill the gallery shows.
const subtleAccent = (content) =>
  content.replace(/(?<![\w-])bg-accent(?![\w-])/g, "bg-muted");

// Lets a Next.js server page import any design; some use hooks undeclared.
const asClient = (content) =>
  /^\s*["']use client["']/.test(content)
    ? content
    : `"use client";\n\n${content}`;

fs.rmSync(path.join(root, srcDir), { recursive: true, force: true });
const write = (file, content) => {
  const target = path.join(root, srcDir, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, keepClasses(content));
  return `${srcDir}/${file}`;
};

const items = [];

for (const design of catalog) {
  const result = exportComponent(design.slug);
  if (result.problems.length)
    throw new Error(`${design.slug}: ${result.problems.join("; ")}`);

  const item = {
    name: design.slug,
    type: design.kind === "blocks" ? "registry:block" : "registry:component",
    title: design.title,
    description: `${design.title} from the ${design.topic} collection. Not reviewed against the Nam design principles.`,
    categories: [design.group],
  };

  // A design that only previews a registry component installs that component.
  if (result.entry.startsWith("registry/")) {
    const name = path.basename(result.entry, ".tsx");
    items.push({ ...item, registryDependencies: [`${baseUrl}/${name}.json`] });
    continue;
  }

  const files = [];
  for (const file of result.files) {
    if (file.role === "style") continue;
    const content =
      design.pack === "core" ? subtleAccent(file.content) : file.content;
    files.push({
      path: write(
        `${design.slug}/${file.path}`,
        file.path === result.entry ? asClient(content) : content,
      ),
      type: "registry:component",
      target: `components/nam/${design.slug}/${file.path}`,
    });
  }
  const notice = notices[design.pack];
  if (notice)
    files.push({
      path: write(`${design.slug}/THIRD_PARTY_NOTICE.txt`, `${notice}\n`),
      type: "registry:file",
      target: `components/nam/${design.slug}/THIRD_PARTY_NOTICE.txt`,
    });

  items.push({
    ...item,
    files,
    dependencies: dependencyList(result.dependencies).filter(
      (dep) => !/^(tailwindcss|tw-animate-css|shadcn)(@|$)/.test(dep),
    ),
    registryDependencies: [`${baseUrl}/collection/${stylesName}.json`],
  });
}

// One shared style item, written into the app's global CSS on install. The role
// tokens come from nam-theme; this adds only what the collection needs on top.
const parseCss = (file) =>
  postcss.parse(
    subtleAccent(
      keepClasses(fs.readFileSync(path.join(root, "collection", file), "utf8")),
    ),
  );
const tokens = (node) =>
  Object.fromEntries(
    node.nodes
      .filter((decl) => decl.prop?.startsWith("--"))
      .map((decl) => [decl.prop.slice(2), decl.value.replace(/\s+/g, " ")]),
  );
const toObject = (nodes) => {
  const result = {};
  for (const node of nodes) {
    if (node.type === "comment") continue;
    if (node.type === "decl") {
      result[node.prop] = node.value + (node.important ? " !important" : "");
      continue;
    }
    const key =
      node.type === "rule"
        ? node.selector.replace(/\s+/g, " ")
        : `@${node.name} ${node.params.replace(/\s+/g, " ")}`.trim();
    result[key] = { ...result[key], ...toObject(node.nodes ?? []) };
  }
  return result;
};

const namTheme = JSON.parse(
  fs.readFileSync(path.join(root, "public/r/nam-theme.json"), "utf8"),
).cssVars;
const theme = { theme: {}, light: {}, dark: {} };
for (const node of parseCss("theme.css").nodes) {
  if (node.name === "theme") Object.assign(theme.theme, tokens(node));
  else if (node.selector === ":root") Object.assign(theme.light, tokens(node));
  else if (node.selector?.includes("dark"))
    Object.assign(theme.dark, tokens(node));
}
// The CLI can't write declarations into @theme through css, so split that block.
const animations = parseCss("source-animation.css").nodes.flatMap((node) => {
  if (node.name !== "theme") return node;
  Object.assign(theme.theme, tokens(node));
  return node.nodes.filter((child) => child.type === "atrule");
});
for (const [mode, vars] of Object.entries(theme))
  for (const name of Object.keys(namTheme[mode])) delete vars[name];

items.unshift({
  name: stylesName,
  type: "registry:theme",
  title: "Nam collection styles",
  description:
    "Tokens, animations, and core component classes. Every collection design installs it.",
  dependencies: ["tw-animate-css", "shadcn"],
  registryDependencies: [`${baseUrl}/nam-theme.json`],
  cssVars: theme,
  css: {
    '@import "tw-animate-css"': {},
    '@import "shadcn/tailwind.css"': {},
    // Same default as shadcn init, for apps that don't have it.
    "@layer base": { "*": { "@apply border-border": {} } },
    // Leave the app's own scrollbars alone.
    ...toObject(
      animations.filter(
        (node) => !node.selector?.startsWith("::-webkit-scrollbar"),
      ),
    ),
    // The gallery scopes these to .style-rhea; nam-* names need no scope.
    ...toObject(parseCss("core-style.css").nodes.flatMap((node) => node.nodes)),
  },
});

fs.writeFileSync(
  path.join(root, "registry-collection.json"),
  `${JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "nam-design-system-collection",
      homepage: "https://github.com/namtran6701",
      items,
    },
    null,
    2,
  )}\n`,
);
console.log(`Generated ${items.length} collection registry items.`);
