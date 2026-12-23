import fs from "node:fs";
import path from "node:path";

import Link from "next/link";

import {
  GalleryGrid,
  type GalleryItem,
} from "@/components/registry/gallery-grid";
import { MCPTabs } from "@/components/registry/mcp-tabs";
import { getUIPrimitives, getVariations } from "@/lib/registry";

export default function Home() {
  const host =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "shadcn-faces.vercel.app";

  const showcaseItems = [...getVariations(), ...getUIPrimitives()];

  const galleryItems: GalleryItem[] = showcaseItems.map((item) => {
    const firstFile = item.files?.[0]?.path;
    const absPath = firstFile
      ? path.join(/*turbopackIgnore: true*/ process.cwd(), firstFile)
      : "";
    const source =
      absPath && fs.existsSync(absPath) ? fs.readFileSync(absPath, "utf8") : "";

    return {
      name: item.name,
      title: item.title,
      description: item.description ?? "",
      categories: item.categories ?? [],
      source,
      wide:
        item.name === "face-expressions-grid" ||
        item.name === "face-button-group" ||
        item.name === "face",
    };
  });

  return (
    <main className="container mt-4 max-w-6xl space-y-10 p-5 md:mt-8 md:p-10">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 font-mono text-muted-foreground text-xs">
          <span>shadcn/ui registry</span>
          <span>·</span>
          <span>{galleryItems.length} copyable components</span>
          <span>·</span>
          <span>12 expressions</span>
        </div>
        <h1 className="font-display font-bold text-3xl tracking-tight md:text-4xl">
          Faces
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Drop-in expressive SVG face components and variations for buttons,
          inputs, empty states, avatars, badges, and notifications. Copy any
          component directly or install it with the shadcn CLI.
        </p>
      </header>

      <GalleryGrid items={galleryItems} baseUrl={host} />

      <section className="rounded-xl border bg-card p-6">
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold text-xl">MCP</h2>
          <p className="mb-3 text-muted-foreground text-sm">
            Connect Cursor or Windsurf to{" "}
            <Link href="/r/registry.json" className="underline">
              <code className="text-xs">/r/registry.json</code>
            </Link>{" "}
            to discover and install any component variation automatically.
          </p>
          <MCPTabs rootUrl={host} />
        </div>
      </section>
    </main>
  );
}
