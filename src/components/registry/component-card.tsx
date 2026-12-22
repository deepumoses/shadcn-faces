"use client";

import { Check, Copy } from "lucide-react";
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Component } from "@/lib/registry";

interface ComponentCardProps {
  component: Component;
  baseUrl: string;
  prompt: string;
}

export function ComponentCard({
  component,
  baseUrl,
  prompt,
}: ComponentCardProps) {
  const [copied, setCopied] = useState(false);

  const normalizedHost = (baseUrl || "shadcn-faces.vercel.app").replace(
    /^https?:\/\//,
    "",
  );
  const registryUrl = `https://${normalizedHost}/r/${component.name}.json`;
  const v0RegistryUrl =
    component.type === "registry:block" || component.type === "registry:component"
      ? registryUrl
      : `https://${normalizedHost}/r/faces-kit.json`;
  const npxCommand = `npx shadcn@latest add ${registryUrl}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(npxCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <section>
      <Card id="starting-kit" className="border-foreground/25">
        <CardHeader>
          <div className="flex flex-col gap-4">
            <CardTitle className="font-medium text-lg">Preview</CardTitle>

            <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-16">
              <CardDescription>{component.description}</CardDescription>

              <div className="flex items-center gap-2 sm:ml-auto">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipContent className="font-mono">
                      Copy npx command
                    </TooltipContent>
                    <TooltipTrigger asChild>
                      <Button
                        onClick={copyToClipboard}
                        variant="outline"
                        size="icon"
                        aria-label="Copy npx command to clipboard"
                      >
                        {copied ? (
                          <Check className="size-4" />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </Button>
                    </TooltipTrigger>
                  </Tooltip>
                </TooltipProvider>

                <OpenInV0Button
                  registryUrl={v0RegistryUrl}
                  title={`${component.title}`}
                  prompt={prompt}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-md border bg-muted px-3 py-2">
              <code className="truncate font-mono text-xs">{npxCommand}</code>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col items-center justify-center gap-4 rounded-md px-6">
          <div className="h-[720px] w-full overflow-hidden rounded-md border border-border">
            <iframe
              id="iframe"
              src={`/demo/${component.name}`}
              className="h-full w-full"
              title={`${component.title} Preview`}
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
