#!/usr/bin/env node
/**
 * Faces shadcn/ui Registry Build Script
 *
 * Compiles registry.json + source files into static public/r/<name>.json
 * endpoints matching https://ui.shadcn.com/schema/registry-item.json.
 *
 * You can run either:
 *   npx shadcn build
 * or:
 *   node scripts/build-registry.mjs
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const REGISTRY_PATH = path.join(ROOT, "registry.json");
const OUTPUT_DIR = path.join(ROOT, "public", "r");

/**
 * Rewrites relative imports inside registry source files to Next.js App Router
 * shadcn alias imports (@/lib/face-types, @/hooks/use-cursor-look, @/components/ui/face).
 */
function rewriteImportsForTarget(source) {
  return source
    .replaceAll("../lib/face-types", "@/lib/face-types")
    .replaceAll("../hooks/use-cursor-look", "@/hooks/use-cursor-look")
    .replaceAll('"./face"', '"@/components/ui/face"')
    .replaceAll("'./face'", "'@/components/ui/face'");
}

function buildRegistry() {
  const raw = fs.readFileSync(REGISTRY_PATH, "utf8");
  const registry = JSON.parse(raw);

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // Copy index manifest to public/r/registry.json
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "registry.json"),
    JSON.stringify(registry, null, 2) + "\n",
    "utf8"
  );

  for (const item of registry.items) {
    const compiledFiles = item.files.map((fileEntry) => {
      const absPath = path.join(ROOT, fileEntry.path);
      const rawContent = fs.readFileSync(absPath, "utf8");
      const content = rewriteImportsForTarget(rawContent);

      return {
        path: fileEntry.path,
        content,
        type: fileEntry.type,
        target: fileEntry.target,
      };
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

    const outPath = path.join(OUTPUT_DIR, `${item.name}.json`);
    fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
    console.log(`Built ${path.relative(ROOT, outPath)}`);
  }

  console.log(
    `\nCompiled ${registry.items.length} registry items into ${path.relative(ROOT, OUTPUT_DIR)}/`
  );
}

buildRegistry();
