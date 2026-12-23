"use client";

import * as React from "react";

import { FaceButton } from "@/components/ui/face-button";

export function FaceButtonDanger() {
  const [confirming, setConfirming] = React.useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <FaceButton
        variant="destructive"
        facePlacement="left"
        expression={confirming ? "surprised" : "neutral"}
        hoverExpression="nervous"
        activeExpression="surprised"
        faceProps={{ hair: "spiky", accessory: "bandaid" }}
        onClick={() => setConfirming((v) => !v)}
      >
        {confirming ? "Confirm Removal" : "Remove Project"}
      </FaceButton>
      <span className="text-muted-foreground text-xs">
        {confirming ? "Click again to reset" : "Turns nervous on hover"}
      </span>
    </div>
  );
}
