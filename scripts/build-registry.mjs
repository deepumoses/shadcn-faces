#!/usr/bin/env node
/**
 * Faces shadcn/ui Registry Build Script (zero-dependency fallback)
 *
 * Compiles registry.json + source files into static public/r/<name>.json
 * endpoints matching https://ui.shadcn.com/schema/registry-item.json.
 *
 * Prefer the official CLI:
 *   npm run registry:validate
 *   npm run registry:build
 * Or run this standalone compiler directly:
 *   node scripts/build-registry.mjs
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const REGISTRY_PATH = path.join(ROOT, "registry.json");
const OUTPUT_DIR = path.join(ROOT, "public", "r");

const OPTIONAL_ITEM_KEYS = [
  "author",
  "docs",
  "categories",
  "meta",
  "cssVars",
  "css",
  "envVars",
  "tailwind",
  "devDependencies",
];

function buildRegistry() {
  const raw = fs.readFileSync(REGISTRY_PATH, "utf8");
  const registry = JSON.parse(raw);

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // Clean stale JSON endpoints not present in registry.json
  const expectedFiles = new Set([
    "registry.json",
    ...registry.items.map((item) => `${item.name}.json`),
  ]);
  for (const entry of fs.readdirSync(OUTPUT_DIR)) {
    if (entry.endsWith(".json") && !expectedFiles.has(entry)) {
      fs.unlinkSync(path.join(OUTPUT_DIR, entry));
      console.log(`Removed stale ${path.relative(ROOT, path.join(OUTPUT_DIR, entry))}`);
    }
  }

  // Copy index manifest to public/r/registry.json
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "registry.json"),
    JSON.stringify(registry, null, 2) + "\n",
    "utf8"
  );

  for (const item of registry.items) {
    const compiledFiles = item.files.map((fileEntry) => {
      const absPath = path.join(ROOT, fileEntry.path);
      const content = fs.readFileSync(absPath, "utf8");
      const out = {
        path: fileEntry.path,
        content,
        type: fileEntry.type,
      };
      if (fileEntry.target) {
        out.target = fileEntry.target;
      }
      return out;
    });

    const payload = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
      dependencies: item.dependencies ?? [],
      registryDependencies: item.registryDependencies ?? [],
      files: compiledFiles,
    };

    for (const key of OPTIONAL_ITEM_KEYS) {
      if (item[key] !== undefined) {
        payload[key] = item[key];
      }
    }

    const outPath = path.join(OUTPUT_DIR, `${item.name}.json`);
    fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
    console.log(`Built ${path.relative(ROOT, outPath)}`);
  }

  console.log(
    `\nCompiled ${registry.items.length} registry items into ${path.relative(ROOT, OUTPUT_DIR)}/`
  );
}

buildRegistry();
