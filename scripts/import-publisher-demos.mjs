// Build the committed preview sources from reviewed MIT-licensed snapshots.
// Usage: node scripts/import-publisher-demos.mjs <beUI root> <Opensource UI root> <shadcn v4 root>
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";

const [beuiRoot, opensourceRoot, shadcnRoot] = process.argv.slice(2);
if (!shadcnRoot) throw new Error("Pass the three publisher source roots.");
const output = path.resolve("publisher-demos/vendor");
const entries = JSON.parse(fs.readFileSync("src/source-catalog.json", "utf8"));
const packages = new Set();
const generated = new Map();
const skipped = [];

const presets = {
  beui: { root: beuiRoot, home: "https://beui.dev" },
  "opensource-ui": { root: opensourceRoot, home: "https://opensourceui.in" },
  "shadcn-ui": { root: shadcnRoot, home: "https://ui.shadcn.com" },
};

function ast(source) {
  return parse(source, { sourceType: "module", plugins: ["typescript", "jsx"] })
    .program.body;
}

function visit(node, callback) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const child of node) visit(child, callback);
    return;
  }
  if (node.type) callback(node);
  for (const [key, child] of Object.entries(node)) {
    if (key !== "loc") visit(child, callback);
  }
}

function read(root, file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function findFile(root, base) {
  return [
    base,
    ...[".tsx", ".ts", ".jsx", ".js", ".css"].map((ext) => base + ext),
    path.join(base, "index.tsx"),
    path.join(base, "index.ts"),
  ].find((file) =>
    fs.statSync(path.join(root, file), { throwIfNoEntry: false })?.isFile(),
  );
}

function relative(from, to) {
  const value = path.relative(path.dirname(from), to);
  return value.startsWith(".") ? value : "./" + value;
}

function packageName(specifier) {
  const [scope, name] = specifier.split("/");
  return scope.startsWith("@") ? scope + "/" + name : scope;
}

function requireFile(sourceId, file, files, dependencies, supplied) {
  if (files.has(file)) return;
  const { root, home } = presets[sourceId];
  const source = supplied ?? read(root, file);
  files.set(file, source);
  if (file.endsWith(".css") || file.endsWith(".json")) return;

  const replaces = [];
  const moduleNodes = new Set();
  const statements = ast(source);
  visit(statements, (node) => {
    if (
      (node.type === "ImportDeclaration" && node.importKind !== "type") ||
      (node.type.startsWith("Export") && node.exportKind !== "type")
    ) {
      if (node.source) moduleNodes.add(node.source);
    }
    if (
      node.type === "CallExpression" &&
      node.callee.type === "Import" &&
      node.arguments[0]?.type === "StringLiteral"
    )
      moduleNodes.add(node.arguments[0]);
  });

  for (const node of moduleNodes) {
    const specifier = node.value;
    let replacement;
    if (specifier === "next/image" || specifier === "next/link") {
      replacement = relative(`${sourceId}/${file}`, "../framework-shims.tsx");
      const exportName =
        specifier === "next/image" ? "PreviewImage" : "PreviewLink";
      const declaration = statements.find(
        (statement) => statement.source === node,
      );
      if (
        !declaration ||
        declaration.specifiers[0]?.type !== "ImportDefaultSpecifier"
      ) {
        throw new Error("Unsupported import " + specifier);
      }
      const binding = declaration.specifiers[0].local.name;
      replaces.push([
        declaration.start,
        declaration.end,
        `import { ${exportName} as ${binding} } from "${replacement}";`,
      ]);
      continue;
    }
    if (specifier === "cn" && sourceId === "shadcn-ui") {
      replacement = relative(`${sourceId}/${file}`, "../framework-shims.tsx");
    } else if (specifier === "@/app/(create)/components/icon-placeholder") {
      replacement = relative(`${sourceId}/${file}`, "../icon-shim.tsx");
    } else if (specifier === "radix-ui" || specifier === "vaul") {
      replacement = relative(
        `${sourceId}/${file}`,
        specifier === "radix-ui" ? "../radix-shims.tsx" : "../drawer-shim.tsx",
      );
      dependencies.add(packageName(specifier));
    } else if (
      specifier === "react-dom" &&
      sourceId === "beui" &&
      statements.some(
        (statement) =>
          statement.source === node &&
          statement.specifiers?.some(
            (binding) => binding.imported?.name === "createPortal",
          ),
      )
    ) {
      replacement = relative(`${sourceId}/${file}`, "../framework-shims.tsx");
    } else if (specifier.startsWith("@/") || specifier.startsWith(".")) {
      const base = specifier.startsWith("@/")
        ? specifier.slice(2)
        : path.normalize(path.join(path.dirname(file), specifier));
      const target = findFile(root, base);
      if (!target && sourceId === "shadcn-ui" && base === "lib/utils") {
        replacement = relative(`${sourceId}/${file}`, "../framework-shims.tsx");
      } else if (!target) {
        throw new Error("Missing " + specifier + " in " + file);
      } else {
        requireFile(sourceId, target, files, dependencies);
        replacement = relative(file, target);
      }
    } else {
      if (
        /^(node:|next\/|@tanstack\/react-(router|start)|server-only$)/.test(
          specifier,
        )
      ) {
        throw new Error("Framework runtime " + specifier + " in " + file);
      }
      dependencies.add(packageName(specifier));
    }
    if (replacement)
      replaces.push([node.start, node.end, JSON.stringify(replacement)]);
  }

  // Standalone demos use root-relative public assets on their original sites.
  // Keep those asset URLs pointed at their original host.
  visit(statements, (node) => {
    if (
      !["StringLiteral", "JSXText"].includes(node.type) ||
      moduleNodes.has(node)
    )
      return;
    const value = node.value;
    if (
      typeof value === "string" &&
      /^\/[\w/@.%+~-]+\.(png|jpg|jpeg|gif|webp|svg|mp4|webm|wav|mp3)$/i.test(
        value,
      )
    ) {
      replaces.push([node.start, node.end, JSON.stringify(home + value)]);
    }
  });

  let transformed = source;
  for (const [start, end, content] of replaces.sort((a, b) => b[0] - a[0])) {
    transformed =
      transformed.slice(0, start) + content + transformed.slice(end);
  }
  // The snapshots are upstream TypeScript maintained against their own toolchain.
  files.set(file, "// @ts-nocheck\n" + transformed.trimEnd() + "\n");
}

function addDemo(entry, file, supplied, exportName = "default") {
  const files = new Map();
  const dependencies = new Set();
  const sourceId = entry.source;
  try {
    requireFile(sourceId, file, files, dependencies, supplied);
  } catch (error) {
    skipped.push([`${sourceId}:${entry.slug}`, error.message]);
    return;
  }
  const entryFile = `entries/${entry.slug}.tsx`;
  const demoImport = relative(entryFile, file);
  const wrapper =
    sourceId === "shadcn-ui"
      ? `import { Tooltip } from "radix-ui";\nimport ${exportName === "default" ? "Demo" : `{ ${exportName} as Demo }`} from "${demoImport}";\n\nexport default function Preview() {\n  return <Tooltip.Provider><Demo /></Tooltip.Provider>;\n}\n`
      : `export { ${exportName === "default" ? exportName : exportName + " as default"} } from "${demoImport}";\n`;
  generated.set(`${sourceId}/${entryFile}`, wrapper);
  for (const [upstreamFile, code] of files) {
    generated.set(`${sourceId}/${upstreamFile}`, code);
  }
  for (const dependency of dependencies) packages.add(dependency);
}

const beui = read(beuiRoot, "components/previews/index.tsx");
const beuiIndex = new Map(
  Array.from(
    beui.matchAll(
      /"([\w/.-]+)": dynamic\(\(\) =>\s*import\("\.\/([\w/.-]+)"\)\.then\(\s*\(m\) => m\.(\w+)/g,
    ),
    ([, key, file, name]) => [
      key,
      { file: "components/previews/" + file + ".tsx", name },
    ],
  ),
);

const opensource = read(opensourceRoot, "lib/showcase/showcase.tsx");
const opensourceStatements = ast(opensource);
const opensourceDemos = new Map();
visit(opensourceStatements, (node) => {
  if (
    node.type === "CallExpression" &&
    node.callee.name === "c" &&
    node.arguments[0]?.type === "StringLiteral" &&
    node.arguments[1]
  ) {
    opensourceDemos.set(node.arguments[0].value, node.arguments[1]);
  }
});
const opensourceImports = opensourceStatements.filter(
  (node) => node.type === "ImportDeclaration",
);

const shadcn = JSON.parse(read(shadcnRoot, "inventory.json"));
const shadcnDocs = fs.existsSync(path.join(shadcnRoot, "doc-demos.json"))
  ? JSON.parse(read(shadcnRoot, "doc-demos.json"))
  : {};
const beuiDefaultPreviews = {
  "agent-activity": "agents/agent-activity-mixed",
  "approval-card": "agents/approval-card-review",
  "tool-result": "agents/tool-result-terminal",
};

for (const entry of entries) {
  if (entry.source === "beui") {
    const parts = new URL(entry.url).pathname.split("/").filter(Boolean);
    if (parts[0] === "components") parts.shift();
    const [family, route] = parts;
    const demo =
      beuiIndex.get(`${family}/${entry.slug}`) ??
      beuiIndex.get(`${family}/${parts.slice(1).join("-")}`) ??
      beuiIndex.get(`${family}/${route}`) ??
      beuiIndex.get(beuiDefaultPreviews[entry.slug]);
    if (!demo) {
      skipped.push([`beui:${entry.slug}`, "Publisher demo was not found"]);
      continue;
    }
    const wrapper = `demo/${entry.slug}.tsx`;
    addDemo(
      entry,
      wrapper,
      `export { ${demo.name} as default } from "${relative(wrapper, demo.file)}";\n`,
    );
  } else if (entry.source === "opensource-ui") {
    const node = opensourceDemos.get(entry.slug);
    if (!node) {
      skipped.push([
        `opensource-ui:${entry.slug}`,
        "Publisher demo was not found",
      ]);
      continue;
    }
    const identifiers = new Set();
    visit(node, (child) => {
      if (child.type === "Identifier" || child.type === "JSXIdentifier")
        identifiers.add(child.name);
    });
    const imports = opensourceImports.flatMap((declaration) => {
      const bindings = declaration.specifiers.filter(
        (item) =>
          item.type === "ImportSpecifier" && identifiers.has(item.local.name),
      );
      if (!bindings.length) return [];
      const names = bindings
        .map((binding) => opensource.slice(binding.start, binding.end))
        .join(", ");
      return [
        `import { ${names} } from ${JSON.stringify(declaration.source.value)};`,
      ];
    });
    const example = opensource.slice(node.start, node.end);
    addDemo(
      entry,
      `demo/${entry.slug}.tsx`,
      `${imports.join("\n")}\nexport default function Demo() { return (${example}); }\n`,
    );
  } else if (entry.source === "shadcn-ui") {
    const match = entry.preview?.match(/\/view\/new-york-v4\/([^/]+)$/);
    const file = (match && shadcn[match[1]]?.[0]) ?? shadcnDocs[entry.slug];
    if (!file) continue;
    const code = read(shadcnRoot, file);
    const declarations = ast(code);
    const declared = declarations.find(
      (node) => node.type === "ExportDefaultDeclaration",
    );
    const named = declarations.find(
      (node) =>
        node.type === "ExportNamedDeclaration" &&
        node.declaration?.type === "FunctionDeclaration" &&
        /^[A-Z]/.test(node.declaration.id?.name),
    );
    if (named && !declared) {
      addDemo(entry, file, undefined, named.declaration.id.name);
      continue;
    }
    if (!declared) {
      skipped.push([
        `shadcn-ui:${entry.slug}`,
        "Example has no default component",
      ]);
      continue;
    }
    addDemo(entry, file);
  }
}

fs.rmSync(output, { force: true, recursive: true });
for (const [file, content] of generated) {
  const target = path.join(output, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}
for (const [source, { root }] of Object.entries(presets)) {
  fs.mkdirSync("public/licenses", { recursive: true });
  fs.copyFileSync(path.join(root, "LICENSE"), `public/licenses/${source}.txt`);
}
// The gallery lists only designs that run live in it.
// Keeps the snapshot's one-entry-per-line format from refresh-source-catalog.py.
const lines = fs
  .readFileSync("src/source-catalog.json", "utf8")
  .trim()
  .split("\n")
  .slice(1, -1);
const live = lines.filter(
  (_, index) =>
    !(entries[index].source in presets) ||
    generated.has(
      `${entries[index].source}/entries/${entries[index].slug}.tsx`,
    ),
);
fs.writeFileSync(
  "src/source-catalog.json",
  `[\n${live.map((line) => line.replace(/,$/, "")).join(",\n")}\n]\n`,
);
console.log(
  "Imported",
  [...generated.keys()].filter((file) => file.includes("/entries/")).length,
  "demos",
);
console.log("Packages:", [...packages].sort().join(" "));
console.log("Skipped:", JSON.stringify(skipped));
