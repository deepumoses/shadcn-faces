"use client";

import { FaceButton } from "@/components/ui/face-button";

export function FaceButtonGroup() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <FaceButton
        variant="default"
        size="sm"
        facePlacement="left"
        expression="happy"
        hoverExpression="excited"
        activeExpression="celebrate"
        faceProps={{ hair: "classic", accessory: "round-glasses" }}
      >
        Default
      </FaceButton>
      <FaceButton
        variant="secondary"
        size="sm"
        facePlacement="right"
        expression="thinking"
        hoverExpression="wink"
        activeExpression="happy"
        faceProps={{ hair: "curly", tone: "cobalt" }}
      >
        Secondary
      </FaceButton>
      <FaceButton
        variant="outline"
        size="sm"
        facePlacement="left"
        expression="cool"
        hoverExpression="wink"
        activeExpression="celebrate"
        faceProps={{ hair: "bun", accessory: "sunglasses" }}
      >
        Outline
      </FaceButton>
      <FaceButton
        variant="ghost"
        size="sm"
        facePlacement="left"
        expression="neutral"
        hoverExpression="happy"
        activeExpression="excited"
        faceProps={{ hair: "wavy", tone: "emerald" }}
      >
        Ghost
      </FaceButton>
    </div>
  );
}
