"use client";

import * as React from "react";

import { AttachmentPlayground } from "@/components/AttachmentPlayground";
import { FaceStudio } from "@/components/FaceStudio";
import type { FaceConfig } from "@/lib/face-types";

export function FaceStudioBlock() {
  const [config, setConfig] = React.useState<FaceConfig>({
    expression: "happy",
    hair: "classic",
    accessory: "round-glasses",
    facialHair: "none",
    tone: "ink",
    frame: "none",
    collar: true,
    lookAtCursor: true,
    blink: true,
    flip: false,
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <FaceStudio config={config} onChange={setConfig} />
      <AttachmentPlayground baseConfig={config} />
    </div>
  );
}
