"use client";

import * as React from "react";
import { ArrowUpRight, Check, Code2, Terminal } from "lucide-react";
import Link from "next/link";

import { FaceAvatarStack } from "@/components/variations/face-avatar-stack";
import { FaceButtonDanger } from "@/components/variations/face-button-danger";
import { FaceButtonGroup } from "@/components/variations/face-button-group";
import { FaceButtonPeek } from "@/components/variations/face-button-peek";
import { FaceButtonSleep } from "@/components/variations/face-button-sleep";
import { FaceEmptyState } from "@/components/variations/face-empty-state";
import { FaceExpressionsGrid } from "@/components/variations/face-expressions-grid";
import { FaceFeedbackPicker } from "@/components/variations/face-feedback-picker";
import { FaceInputValidation } from "@/components/variations/face-input-validation";
import { FaceSearchBar } from "@/components/variations/face-search-bar";
import { FaceStatusBadge } from "@/components/variations/face-status-badge";
import { FaceToastCard } from "@/components/variations/face-toast-card";
import { FaceAttachDemo, FaceButtonDemo, FaceDemo } from "@/app/demo/[name]/demos";
import { cn } from "@/lib/utils";

export interface GalleryItem {
  name: string;
  title: string;
  description: string;
  categories: string[];
  source: string;
  wide?: boolean;
}

const PREVIEW_MAP: Record<string, React.ReactNode> = {
  "face-button-peek": <FaceButtonPeek />,
  "face-button-danger": <FaceButtonDanger />,
  "face-button-sleep": <FaceButtonSleep />,
  "face-button-group": <FaceButtonGroup />,
  "face-input-validation": <FaceInputValidation />,
  "face-search-bar": <FaceSearchBar />,
  "face-empty-state": <FaceEmptyState />,
  "face-avatar-stack": <FaceAvatarStack />,
  "face-feedback-picker": <FaceFeedbackPicker />,
  "face-status-badge": <FaceStatusBadge />,
  "face-toast-card": <FaceToastCard />,
  "face-expressions-grid": <FaceExpressionsGrid />,
  face: <FaceDemo />,
  "face-attach": <FaceAttachDemo />,
  "face-button": <FaceButtonDemo />,
};

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "buttons", label: "Buttons" },
  { id: "inputs", label: "Inputs" },
  { id: "cards", label: "Cards" },
  { id: "feedback", label: "Feedback" },
  { id: "primitives", label: "Primitives" },
];

export function GalleryGrid({
  items,
  baseUrl,
}: {
  items: GalleryItem[];
  baseUrl: string;
}) {
  const [category, setCategory] = React.useState("all");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const normalizedHost = (baseUrl || "shadcn-faces.vercel.app").replace(
    /^https?:\/\//,
    "",
  );

  const filtered =
    category === "all"
      ? items
      : items.filter((item) => item.categories.includes(category));

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 font-medium text-xs transition-colors",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((item) => {
          const cli = `npx shadcn@latest add https://${normalizedHost}/r/${item.name}.json`;
          const cliCopied = copiedKey === `${item.name}:cli`;
          const codeCopied = copiedKey === `${item.name}:code`;

          return (
            <div
              key={item.name}
              className={cn(
                "flex flex-col overflow-hidden rounded-xl border border-border bg-card",
                item.wide && "md:col-span-2",
              )}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
                <div className="min-w-0">
                  <Link
                    href={`/registry/${item.name}`}
                    className="inline-flex items-center gap-1 font-semibold text-sm hover:underline"
                  >
                    <span className="truncate">{item.title}</span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" />
                  </Link>
                  <p className="mt-0.5 line-clamp-1 text-muted-foreground text-xs">
                    {item.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(`${item.name}:code`, item.source)}
                    title="Copy component source"
                    className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-border bg-background px-2 font-medium text-xs transition-colors hover:bg-accent"
                  >
                    {codeCopied ? (
                      <Check className="size-3 text-emerald-600" />
                    ) : (
                      <Code2 className="size-3 text-muted-foreground" />
                    )}
                    <span>{codeCopied ? "Copied" : "Code"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(`${item.name}:cli`, cli)}
                    title="Copy npx install command"
                    className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-border bg-background px-2 font-medium text-xs transition-colors hover:bg-accent"
                  >
                    {cliCopied ? (
                      <Check className="size-3 text-emerald-600" />
                    ) : (
                      <Terminal className="size-3 text-muted-foreground" />
                    )}
                    <span>{cliCopied ? "Copied" : "CLI"}</span>
                  </button>
                </div>
              </div>

              {/* Live Preview */}
              <div className="flex min-h-[220px] flex-1 items-center justify-center bg-background p-6">
                {PREVIEW_MAP[item.name]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
