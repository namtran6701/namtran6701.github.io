// Install the built registry into a blank strict TypeScript app, then typecheck
// and build it. The shadcn CLI installs every main component and one design per
// collection pack; the rest are written from the same JSON, since adding all of
// them through the CLI takes most of an hour.
// Usage: node scripts/check-install.mjs [app-dir]
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registry = path.join(root, "public/r");
const published = "https://namtran6701.github.io/r";
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const catalog = readJson(path.join(root, "src/source-catalog.json"));
const versions = readJson(path.join(root, "package.json"));
const main = readJson(path.join(root, "registry.json")).items;

const app = process.argv[2]
  ? path.resolve(process.argv[2])
  : fs.mkdtempSync(path.join(os.tmpdir(), "nam-install-"));
const write = (file, content) => {
  const target = path.join(app, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(
    target,
    typeof content === "string" ? content : JSON.stringify(content, null, 2),
  );
};
const run = (command, args) =>
  execFileSync(command, args, { cwd: app, stdio: "inherit" });

const pick = (names) =>
  Object.fromEntries(
    names.map((name) => [
      name,
      versions.dependencies[name] ?? versions.devDependencies[name],
    ]),
  );
write("package.json", {
  name: "install-check",
  private: true,
  type: "module",
  dependencies: pick(["react", "react-dom", "clsx", "tailwind-merge"]),
  devDependencies: pick([
    "@tailwindcss/vite",
    "@types/react",
    "@types/react-dom",
    "@vitejs/plugin-react",
    "tailwindcss",
    "typescript",
    "vite",
  ]),
});
write("tsconfig.json", {
  compilerOptions: {
    target: "ES2022",
    lib: ["ES2022", "DOM", "DOM.Iterable"],
    module: "ESNext",
    moduleResolution: "bundler",
    jsx: "react-jsx",
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    types: ["vite/client"],
    paths: { "@/*": ["./src/*"] },
  },
  include: ["src"],
});
write(
  "vite.config.ts",
  `import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default {
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": import.meta.dirname + "/src" } },
};
`,
);
write("components.json", {
  $schema: "https://ui.shadcn.com/schema.json",
  style: "new-york",
  rsc: false,
  tsx: true,
  tailwind: {
    config: "",
    css: "src/index.css",
    baseColor: "neutral",
    cssVariables: true,
  },
  aliases: {
    components: "@/components",
    ui: "@/components/ui",
    lib: "@/lib",
    hooks: "@/hooks",
    utils: "@/lib/utils",
  },
});
write("src/index.css", '@import "tailwindcss";\n');
write(
  "src/lib/utils.ts",
  `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`,
);
run("npm", ["install", "--no-audit", "--no-fund"]);

// Serve this checkout's registry in place of the published one.
const server = http.createServer((request, response) => {
  const file = path.join(registry, path.normalize(request.url));
  if (!fs.existsSync(file)) return response.writeHead(404).end();
  response
    .setHeader("content-type", "application/json")
    .end(fs.readFileSync(file, "utf8").replaceAll(published, local));
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const local = `http://127.0.0.1:${server.address().port}`;

const samples = [
  ...new Map(catalog.map((design) => [design.pack, design.slug])).values(),
];
const urls = [
  ...main.map((item) => `${local}/${item.name}.json`),
  ...samples.map((slug) => `${local}/collection/${slug}.json`),
];
const code = await new Promise((resolve) =>
  spawn(
    path.join(root, "node_modules/.bin/shadcn"),
    ["add", ...urls, "--yes", "--overwrite"],
    { cwd: app, stdio: ["ignore", "inherit", "inherit"] },
  ).on("close", resolve),
);
server.close();
if (code) throw new Error(`shadcn add exited with ${code}`);

const missing = samples.filter((slug) =>
  readJson(path.join(registry, "collection", `${slug}.json`)).files?.some(
    (file) => !fs.existsSync(path.join(app, "src", file.target)),
  ),
);
if (missing.length) throw new Error(`Not installed: ${missing.join(", ")}`);

const packages = new Set();
const entries = [];
for (const { slug } of catalog) {
  const item = readJson(path.join(registry, "collection", `${slug}.json`));
  item.dependencies?.forEach((name) => packages.add(name));
  for (const file of item.files ?? []) {
    if (file.target.includes("/entries/")) entries.push(file.target);
    if (!samples.includes(slug)) write(`src/${file.target}`, file.content);
  }
}
run("npm", ["install", "--no-audit", "--no-fund", ...packages]);

write(
  "src/main.ts",
  [
    'import "./index.css";',
    "export const designs = [",
    ...entries.map((file) => `  () => import("./${file.slice(0, -4)}"),`),
    "];",
    "Object.assign(window, { designs });",
    "",
  ].join("\n"),
);
write(
  "index.html",
  '<!doctype html><div id="root"></div><script type="module" src="/src/main.ts"></script>\n',
);
run("npx", ["tsc"]);
run("npx", ["vite", "build", "--logLevel", "warn"]);
console.log(
  `Installed ${main.length} main items and ${catalog.length} collection designs.`,
);
