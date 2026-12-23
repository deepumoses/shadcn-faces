"use client";

import * as React from "react";

import { FaceButton } from "@/components/ui/face-button";

export function FaceButtonPeek() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <FaceButton
        facePlacement="peek-top"
        expression="neutral"
        hoverExpression="excited"
        activeExpression="celebrate"
        faceProps={{ hair: "beanie", accessory: "blush", lookAtCursor: true }}
        onClick={() => setCount((n) => n + 1)}
      >
        Ship Release
      </FaceButton>
      <span className="font-mono text-muted-foreground text-xs tabular-nums">
        {count === 0
          ? "Hover or click to react"
          : `Shipped ${count} ${count === 1 ? "time" : "times"}`}
      </span>
    </div>
  );
}
