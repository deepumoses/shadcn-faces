"use client";

import * as React from "react";

import { FaceButton } from "@/components/ui/face-button";

export function FaceButtonSleep() {
  const [locked, setLocked] = React.useState(true);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <FaceButton
        variant="outline"
        disabled={locked}
        expression="happy"
        hoverExpression="wink"
        activeExpression="excited"
        faceProps={{ hair: "bob", accessory: "earrings" }}
      >
        Sync Workspace
      </FaceButton>
      <button
        type="button"
        onClick={() => setLocked((v) => !v)}
        className="h-10 cursor-pointer whitespace-nowrap rounded-lg border border-border bg-secondary px-3.5 font-medium text-secondary-foreground text-xs transition-colors hover:bg-accent"
      >
        {locked ? "Wake Up" : "Put to Sleep"}
      </button>
    </div>
  );
}
