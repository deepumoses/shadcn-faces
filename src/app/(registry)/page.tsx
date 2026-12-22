import { ArrowRight, Blocks, Component, ToyBrick, Wrench } from "lucide-react";
import Link from "next/link";

import { MCPTabs } from "@/components/registry/mcp-tabs";
import { Face } from "@/components/ui/face";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getBlocks,
  getComponents,
  getHooksAndLibs,
  getUIPrimitives,
} from "@/lib/registry";

const uiItems = getUIPrimitives();
const componentItems = getComponents();
const blockItems = getBlocks();
const helperItems = getHooksAndLibs();

export default function Home() {
  const host =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "shadcn-faces.vercel.app";

  return (
    <main className="container mt-4 max-w-5xl p-5 md:mt-8 md:p-10">
      <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <h1 className="font-display font-bold text-3xl tracking-tight md:text-4xl">
            Faces Registry
          </h1>
          <p className="max-w-xl text-muted-foreground">
            Expressive illustrated monochrome SVG faces for shadcn/ui. Distribute
            configurable characters, reactive wrappers, hooks, and presets to any
            React project.
          </p>
        </div>
        <div className="shrink-0 rounded-xl border bg-card p-4">
          <Face
            expression="happy"
            hair="classic"
            accessory="round-glasses"
            size={84}
            lookAtCursor
            blink
          />
        </div>
      </div>

      <Card className="mb-4 shadow-none">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between">
            <CardTitle>Blocks</CardTitle>
            <div className="rounded-md bg-primary p-1.5">
              <Blocks className="size-4 text-primary-foreground" />
            </div>
          </div>
          <CardDescription>
            Interactive studio and playground blocks ready to drop in
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {blockItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between"
              >
                <Link
                  href={`/registry/${item.name}`}
                  className="text-sm font-medium hover:underline"
                >
                  {item.title}
                </Link>
                <ArrowRight className="size-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="mb-4 grid gap-4 md:grid-cols-3">
        <Card className="shadow-none">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-between">
              <CardTitle>UI Primitives</CardTitle>
              <div className="rounded-md bg-foreground p-1.5">
                <ToyBrick className="size-4 text-background" />
              </div>
            </div>
            <CardDescription>
              Core face, wrapper, and button components
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {uiItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between"
                >
                  <Link
                    href={`/registry/${item.name}`}
                    className="text-sm hover:underline"
                  >
                    {item.title}
                  </Link>
                  <ArrowRight className="size-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-between">
              <CardTitle>Components</CardTitle>
              <div className="rounded-md bg-foreground p-1.5">
                <Component className="size-4 text-background" />
              </div>
            </div>
            <CardDescription>
              Complete self-contained kits and bundles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {componentItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between"
                >
                  <Link
                    href={`/registry/${item.name}`}
                    className="text-sm hover:underline"
                  >
                    {item.title}
                  </Link>
                  <ArrowRight className="size-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-between">
              <CardTitle>Hooks &amp; Lib</CardTitle>
              <div className="rounded-md bg-foreground p-1.5">
                <Wrench className="size-4 text-background" />
              </div>
            </div>
            <CardDescription>
              Cursor tracking, blinking, types, and presets
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {helperItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between"
                >
                  <Link
                    href={`/registry/${item.name}`}
                    className="text-sm hover:underline"
                  >
                    {item.title}
                  </Link>
                  <ArrowRight className="size-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-4 rounded-lg border bg-card p-6">
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold text-xl">MCP</h2>
          <p className="mb-4 text-muted-foreground text-sm">
            Integrate this registry with AI IDEs using Model Context Protocol
            (MCP). Points directly to{" "}
            <Link href="/r/registry.json" className="underline">
              <code className="text-xs">/r/registry.json</code>
            </Link>{" "}
            so Cursor and Windsurf can discover and install components and
            theme tokens.
          </p>

          <MCPTabs rootUrl={host} />
        </div>
      </div>

      <div className="rounded-lg border bg-card p-6">
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold text-xl">About</h2>
          <p className="text-muted-foreground text-sm">
            Built following the Vercel Registry Starter architecture with Next.js
            App Router, Tailwind CSS v4, and the official shadcn/ui registry
            specification. Every item exposes a live preview, copyable CLI
            install command, and <span className="font-semibold">Open in v0</span>{" "}
            button.
          </p>
          <p className="mt-2 text-muted-foreground text-sm">
            Start with the{" "}
            <Link href="/registry/face-studio" className="underline">
              Face Studio block
            </Link>{" "}
            or browse{" "}
            <Link href="/tokens" className="underline">
              Design Tokens &amp; Ink Palettes
            </Link>
            .
          </p>
          <p className="mt-3 text-sm">
            <a
              href="https://github.com/deepumoses/shadcn-faces"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              GitHub Repository
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
