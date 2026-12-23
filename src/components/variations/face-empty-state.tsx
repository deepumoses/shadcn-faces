"use client";

import * as React from "react";

import { Face } from "@/components/ui/face";
import { FaceButton } from "@/components/ui/face-button";

export function FaceEmptyState() {
  const [created, setCreated] = React.useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col items-center rounded-xl border border-dashed border-border bg-card p-8 text-center">
      <Face
        expression={created ? "celebrate" : "sleeping"}
        hair="wavy"
        accessory={created ? "blush" : "none"}
        size={72}
        lookAtCursor
      />
      <h3 className="mt-4 font-semibold text-base">
        {created ? "Project created!" : "No projects yet"}
      </h3>
      <p className="mt-1.5 text-muted-foreground text-xs">
        {created
          ? "Your workspace is ready to start building."
          : "Create your first project to wake things up."}
      </p>
      <div className="mt-5">
        <FaceButton
          size="sm"
          expression="neutral"
          hoverExpression="happy"
          activeExpression="celebrate"
          faceProps={{ hair: "beanie" }}
          onClick={() => setCreated((v) => !v)}
        >
          {created ? "Reset Empty State" : "New Project"}
        </FaceButton>
      </div>
    </div>
  );
}
