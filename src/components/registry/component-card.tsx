"use client";

import { Check, Code2, Copy, Eye } from "lucide-react";
import { useState } from "react";

import { OpenInV0Button } from "@/components/registry/open-in-v0";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Component } from "@/lib/registry";

export interface SourceFile {
  path: string;
  content: string;
}

interface ComponentCardProps {
  component: Component;
  baseUrl: string;
  prompt: string;
  sources: SourceFile[];
}

type PackageManager = "npx" | "pnpm" | "bun";

function formatCli(pm: PackageManager, registryUrl: string) {
  if (pm === "pnpm") return `pnpm dlx shadcn@latest add ${registryUrl}`;
  if (pm === "bun") return `bunx --bun shadcn@latest add ${registryUrl}`;
  return `npx shadcn@latest add ${registryUrl}`;
}

export function ComponentCard({
  component,
  baseUrl,
  prompt,
  sources,
}: ComponentCardProps) {
  const [pm, setPm] = useState<PackageManager>("npx");
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeFilePath, setActiveFilePath] = useState(sources[0]?.path ?? "");

  const normalizedHost = (baseUrl || "shadcn-faces.vercel.app").replace(
    /^https?:\/\//,
    "",
  );
  const registryUrl = `https://${normalizedHost}/r/${component.name}.json`;
  const v0RegistryUrl =
    component.type === "registry:component"
      ? registryUrl
      : `https://${normalizedHost}/r/faces-kit.json`;
  const installCmd = formatCli(pm, registryUrl);

  const activeFile =
    sources.find((f) => f.path === activeFilePath) ?? sources[0];

  const copyText = async (text: string, onDone: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
    onDone(true);
    setTimeout(() => onDone(false), 1800);
  };

  return (
    <section>
      <Card id="starting-kit" className="border-foreground/15">
        <CardHeader className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="font-medium text-lg">
                {component.title}
              </CardTitle>
              <CardDescription>{component.description}</CardDescription>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <OpenInV0Button
                registryUrl={v0RegistryUrl}
                title={component.title}
                prompt={prompt}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-lg border bg-muted p-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto">
              <div className="flex shrink-0 items-center gap-0.5 rounded-md border bg-background p-0.5">
                {(["npx", "pnpm", "bun"] as PackageManager[]).map((manager) => (
                  <button
                    key={manager}
                    type="button"
                    onClick={() => setPm(manager)}
                    className={`cursor-pointer rounded px-2 py-0.5 font-mono text-xs transition-colors ${
                      pm === manager
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {manager}
                  </button>
                ))}
              </div>
              <code className="whitespace-nowrap font-mono text-xs">
                {installCmd}
              </code>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={() => copyText(installCmd, setCopiedCli)}
              className="shrink-0"
            >
              {copiedCli ? (
                <Check className="mr-1.5 size-3.5" />
              ) : (
                <Copy className="mr-1.5 size-3.5" />
              )}
              {copiedCli ? "Copied" : "Copy CLI"}
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="preview" className="w-full">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <TabsList>
                <TabsTrigger value="preview" className="gap-1.5">
                  <Eye className="size-3.5" />
                  Preview
                </TabsTrigger>
                <TabsTrigger value="code" className="gap-1.5">
                  <Code2 className="size-3.5" />
                  Code
                </TabsTrigger>
              </TabsList>

              {activeFile && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => copyText(activeFile.content, setCopiedCode)}
                >
                  {copiedCode ? (
                    <Check className="mr-1.5 size-3.5" />
                  ) : (
                    <Copy className="mr-1.5 size-3.5" />
                  )}
                  {copiedCode ? "Copied Code" : "Copy Code"}
                </Button>
              )}
            </div>

            <TabsContent value="preview">
              <div className="h-[520px] w-full overflow-hidden rounded-lg border border-border bg-card">
                <iframe
                  id="iframe"
                  src={`/demo/${component.name}`}
                  className="h-full w-full"
                  title={`${component.title} Preview`}
                />
              </div>
            </TabsContent>

            <TabsContent value="code">
              <div className="overflow-hidden rounded-lg border border-border bg-muted">
                {sources.length > 1 && (
                  <div className="flex flex-wrap gap-1 border-b bg-card p-2">
                    {sources.map((file) => (
                      <button
                        key={file.path}
                        type="button"
                        onClick={() => setActiveFilePath(file.path)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                          file.path === activeFile?.path
                            ? "bg-foreground text-background"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {file.path.split("/").pop()}
                      </button>
                    ))}
                  </div>
                )}
                {activeFile && (
                  <div className="border-b px-4 py-2 font-mono text-muted-foreground text-xs">
                    {activeFile.path}
                  </div>
                )}
                <pre className="max-h-[520px] overflow-auto p-4 font-mono text-xs leading-relaxed">
                  <code>{activeFile?.content ?? ""}</code>
                </pre>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
}
