"use client";

import * as React from "react";

import { FaceAttach } from "@/components/ui/face-attach";
import type { FaceExpression } from "@/lib/face-types";

export function FaceInputValidation() {
  const [value, setValue] = React.useState("");

  const expression: FaceExpression = React.useMemo(() => {
    const trimmed = value.trim().toLowerCase();
    if (!trimmed) return "neutral";
    if (
      trimmed.includes("error") ||
      trimmed.includes("bug") ||
      trimmed.includes("fail")
    ) {
      return "nervous";
    }
    if (trimmed.length >= 6) return "happy";
    return "thinking";
  }, [value]);

  const statusText =
    expression === "happy"
      ? "Looks good"
      : expression === "nervous"
        ? "Contains a warning word"
        : expression === "thinking"
          ? "Keep typing (6+ chars)..."
          : 'Try "faces-ui" or "error"';

  return (
    <div className="w-full max-w-xs space-y-2">
      <FaceAttach
        placement="right"
        forceExpression={expression}
        faceProps={{
          hair: "curly",
          accessory: "round-glasses",
          size: 38,
          lookAtCursor: true,
        }}
        className="w-full"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Workspace slug..."
          aria-label="Workspace slug"
          className="h-10 w-full rounded-lg border border-input bg-background px-3.5 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
        />
      </FaceAttach>
      <p className="text-muted-foreground text-xs">{statusText}</p>
    </div>
  );
}
