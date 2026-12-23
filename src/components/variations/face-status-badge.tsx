"use client";

import { Face } from "@/components/ui/face";
import type { FaceExpression, FaceHairStyle, FaceTone } from "@/lib/face-types";
import { cn } from "@/lib/utils";

const STATUSES: {
  label: string;
  expression: FaceExpression;
  tone: FaceTone;
  hair: FaceHairStyle;
  className: string;
}[] = [
  {
    label: "All good",
    expression: "happy",
    tone: "emerald",
    hair: "classic",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  {
    label: "Thinking",
    expression: "thinking",
    tone: "cobalt",
    hair: "curly",
    className: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  },
  {
    label: "Degraded",
    expression: "nervous",
    tone: "amber",
    hair: "spiky",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  {
    label: "Paused",
    expression: "sleeping",
    tone: "graphite",
    hair: "beanie",
    className: "border-border bg-muted text-muted-foreground",
  },
];

export function FaceStatusBadge() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {STATUSES.map((status) => (
        <span
          key={status.label}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border py-1 pr-3.5 pl-1.5 font-medium text-xs",
            status.className,
          )}
        >
          <Face
            expression={status.expression}
            tone={status.tone}
            hair={status.hair}
            size={24}
            collar={false}
            blink={false}
            label=""
          />
          {status.label}
        </span>
      ))}
    </div>
  );
}
