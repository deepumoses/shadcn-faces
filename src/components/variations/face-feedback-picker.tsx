"use client";

import * as React from "react";

import { Face } from "@/components/ui/face";
import type { FaceExpression } from "@/lib/face-types";
import { cn } from "@/lib/utils";

const FEEDBACK_OPTIONS: {
  id: FaceExpression;
  label: string;
  hair: "classic" | "bob" | "curly" | "beanie";
}[] = [
  { id: "sad", label: "Poor", hair: "classic" },
  { id: "neutral", label: "Okay", hair: "bob" },
  { id: "happy", label: "Good", hair: "curly" },
  { id: "excited", label: "Great", hair: "beanie" },
];

export function FaceFeedbackPicker() {
  const [selected, setSelected] = React.useState<FaceExpression | null>(null);

  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-card p-5 text-center">
      <p className="font-semibold text-sm">How was your experience?</p>
      <p className="mt-1 text-muted-foreground text-xs">
        Pick a mood to send quick feedback
      </p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {FEEDBACK_OPTIONS.map((option) => {
          const active = selected === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelected(option.id)}
              aria-pressed={active}
              className={cn(
                "flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border p-2.5 transition-all",
                active
                  ? "border-foreground bg-accent scale-105"
                  : "border-border bg-background hover:bg-muted",
              )}
            >
              <Face
                expression={option.id}
                hair={option.hair}
                collar={false}
                blink={false}
                size={36}
                label=""
              />
              <span className="font-medium text-xs">{option.label}</span>
            </button>
          );
        })}
      </div>
      {selected && (
        <p className="mt-3 font-mono text-muted-foreground text-xs">
          Thanks for rating: {selected}
        </p>
      )}
    </div>
  );
}
