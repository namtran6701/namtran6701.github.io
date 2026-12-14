// Generate registry-collection.json and its sources from every collection
// design, using the same export as the gallery's copy button. Runs after the
// main registry build, since designs that wrap a registry component read
// public/r. Output is built with: shadcn build registry-collection.json
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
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

fs.rmSync(path.join(root, srcDir), { recursive: true, force: true });
const write = (file, content) => {
  const target = path.join(root, srcDir, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, keepClasses(content));
  return `${srcDir}/${file}`;
};

const items = [];
let stylesheet;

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
    if (file.role === "style") {
      stylesheet ??= file.content;
      continue;
    }
    files.push({
      path: write(`${design.slug}/${file.path}`, file.content),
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

// One shared stylesheet: Tailwind, the collection tokens, and animations.
items.unshift({
  name: stylesName,
  type: "registry:file",
  title: "Nam collection styles",
  description:
    "Tailwind setup, tokens, and animation classes every collection design uses. Import styles/nam.css once from your global CSS.",
  files: [
    {
      path: write(`${stylesName}/nam.css`, stylesheet),
      type: "registry:file",
      target: "styles/nam.css",
    },
  ],
  dependencies: ["tailwindcss", "tw-animate-css", "shadcn"],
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
