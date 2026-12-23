"use client";

import * as React from "react";
import { Check } from "lucide-react";

import { Face } from "@/components/ui/face";
import { FACE_EXPRESSIONS, type FaceExpression } from "@/lib/face-types";
import { cn } from "@/lib/utils";

export function FaceExpressionsGrid() {
  const [copiedId, setCopiedId] = React.useState<FaceExpression | null>(null);

  const copySnippet = async (expression: FaceExpression) => {
    const snippet = `<Face expression="${expression}" />`;
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
    setCopiedId(expression);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {FACE_EXPRESSIONS.map((item) => {
        const isCopied = copiedId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => copySnippet(item.id)}
            className={cn(
              "group flex cursor-pointer flex-col items-center rounded-xl border border-border bg-card p-4 text-center transition-colors hover:bg-accent",
            )}
          >
            <div className="transition-transform duration-150 group-hover:scale-105">
              <Face
                expression={item.id}
                hair="classic"
                accessory="round-glasses"
                blink={false}
                size={56}
                label=""
              />
            </div>
            <span className="mt-2 inline-flex items-center gap-1 font-mono font-medium text-xs">
              {isCopied && <Check className="size-3 text-emerald-600" />}
              {isCopied ? "Copied JSX" : item.id}
            </span>
          </button>
        );
      })}
    </div>
  );
}
