"use client";

import * as React from "react";
import { X } from "lucide-react";

import { FaceAttach } from "@/components/ui/face-attach";
import type { FaceExpression, FaceHairStyle, FaceTone } from "@/lib/face-types";

const NOTICES: {
  id: string;
  title: string;
  body: string;
  expression: FaceExpression;
  hoverExpression: FaceExpression;
  hair: FaceHairStyle;
  tone: FaceTone;
}[] = [
  {
    id: "shipped",
    title: "Deployment ready",
    body: "All checks passed on production.",
    expression: "celebrate",
    hoverExpression: "excited",
    hair: "beanie",
    tone: "emerald",
  },
  {
    id: "warn",
    title: "Rate limit approaching",
    body: "You have used 88% of your quota.",
    expression: "nervous",
    hoverExpression: "surprised",
    hair: "spiky",
    tone: "crimson",
  },
];

export function FaceToastCard() {
  const [dismissed, setDismissed] = React.useState<string[]>([]);
  const visible = NOTICES.filter((n) => !dismissed.includes(n.id));

  if (visible.length === 0) {
    return (
      <button
        type="button"
        onClick={() => setDismissed([])}
        className="cursor-pointer rounded-lg border border-border bg-card px-4 py-2 font-medium text-xs hover:bg-muted"
      >
        Restore notifications
      </button>
    );
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {visible.map((notice) => (
        <FaceAttach
          key={notice.id}
          placement="bottom-right"
          expression={notice.expression}
          hoverExpression={notice.hoverExpression}
          faceProps={{
            hair: notice.hair,
            tone: notice.tone,
            size: 36,
            collar: false,
          }}
          className="w-full"
        >
          <div className="flex w-full items-start justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-xs">
            <div className="min-w-0">
              <p className="font-semibold text-sm">{notice.title}</p>
              <p className="mt-0.5 text-muted-foreground text-xs">
                {notice.body}
              </p>
            </div>
            <button
              type="button"
              aria-label={`Dismiss ${notice.title}`}
              onClick={() => setDismissed((prev) => [...prev, notice.id])}
              className="shrink-0 cursor-pointer rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </FaceAttach>
      ))}
    </div>
  );
}
