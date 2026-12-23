"use client";

import * as React from "react";

import { Face } from "@/components/ui/face";
import { FaceAttach } from "@/components/ui/face-attach";
import { FaceButton } from "@/components/ui/face-button";
import { useCursorLook, useNaturalBlink } from "@/hooks/use-cursor-look";
import { FACE_EXPRESSIONS, FACE_PRESETS } from "@/lib/face-types";

export { FaceAvatarStack } from "@/components/variations/face-avatar-stack";
export { FaceButtonDanger } from "@/components/variations/face-button-danger";
export { FaceButtonGroup } from "@/components/variations/face-button-group";
export { FaceButtonPeek } from "@/components/variations/face-button-peek";
export { FaceButtonSleep } from "@/components/variations/face-button-sleep";
export { FaceEmptyState } from "@/components/variations/face-empty-state";
export { FaceExpressionsGrid } from "@/components/variations/face-expressions-grid";
export { FaceFeedbackPicker } from "@/components/variations/face-feedback-picker";
export { FaceInputValidation } from "@/components/variations/face-input-validation";
export { FaceSearchBar } from "@/components/variations/face-search-bar";
export { FaceStatusBadge } from "@/components/variations/face-status-badge";
export { FaceToastCard } from "@/components/variations/face-toast-card";

export function FacesKitDemo() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 p-10">
      <Face
        expression="happy"
        hair="classic"
        accessory="round-glasses"
        size={140}
        lookAtCursor
        blink
      />
      <div className="flex flex-wrap items-center justify-center gap-6">
        <FaceButton
          facePlacement="peek-top"
          expression="neutral"
          hoverExpression="excited"
          activeExpression="celebrate"
          faceProps={{ hair: "beanie", accessory: "blush" }}
        >
          Ship Release
        </FaceButton>
        <FaceAttach
          placement="right"
          expression="neutral"
          hoverExpression="wink"
          activeExpression="celebrate"
          faceProps={{ hair: "bob", accessory: "earrings", size: 36 }}
        >
          <button
            type="button"
            className="rounded-lg border bg-card px-4 py-2 font-medium text-sm"
          >
            Hover me
          </button>
        </FaceAttach>
      </div>
    </div>
  );
}

export function FaceDemo() {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-6 p-10">
      <Face
        expression="happy"
        hair="classic"
        accessory="round-glasses"
        size={156}
        lookAtCursor
        blink
      />
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Face expression="thinking" hair="curly" size={52} />
        <Face expression="wink" hair="bob" tone="cobalt" size={52} />
        <Face expression="celebrate" hair="beanie" tone="emerald" size={52} />
        <Face expression="nervous" hair="spiky" tone="crimson" size={52} />
        <Face expression="cool" hair="bun" accessory="sunglasses" size={52} />
      </div>
    </div>
  );
}

export function FaceAttachDemo() {
  return (
    <div className="flex min-h-[320px] flex-wrap items-center justify-center gap-10 p-10">
      <FaceAttach
        placement="peek-top"
        expression="neutral"
        hoverExpression="excited"
        activeExpression="celebrate"
        faceProps={{ hair: "beanie", accessory: "blush", lookAtCursor: true }}
      >
        <button
          type="button"
          className="rounded-lg bg-foreground px-4 py-2 font-medium text-background text-sm"
        >
          Publish Changes
        </button>
      </FaceAttach>

      <FaceAttach
        placement="left"
        expression="neutral"
        hoverExpression="wink"
        activeExpression="celebrate"
        faceProps={{ hair: "bob", accessory: "earrings" }}
      >
        <button
          type="button"
          className="rounded-lg border bg-card px-4 py-2 font-medium text-sm"
        >
          Hover me
        </button>
      </FaceAttach>

      <FaceAttach
        placement="right"
        expression="neutral"
        hoverExpression="thinking"
        focusExpression="happy"
        faceProps={{ hair: "curly", accessory: "round-glasses" }}
      >
        <input
          type="text"
          placeholder="Focus to react..."
          className="h-10 w-52 rounded-lg border bg-background px-3 text-sm"
        />
      </FaceAttach>
    </div>
  );
}

export function FaceButtonDemo() {
  return (
    <div className="flex min-h-[320px] flex-wrap items-center justify-center gap-6 p-10">
      <FaceButton
        facePlacement="left"
        expression="happy"
        hoverExpression="excited"
        activeExpression="celebrate"
        faceProps={{ lookAtCursor: true }}
      >
        Primary Action
      </FaceButton>
      <FaceButton
        variant="destructive"
        facePlacement="left"
        expression="neutral"
        hoverExpression="nervous"
        activeExpression="surprised"
        faceProps={{ hair: "spiky", accessory: "bandaid" }}
      >
        Remove Project
      </FaceButton>
      <FaceButton
        variant="outline"
        facePlacement="peek-top"
        expression="neutral"
        hoverExpression="wink"
        activeExpression="celebrate"
        faceProps={{ hair: "beanie", accessory: "blush" }}
      >
        Ship Release
      </FaceButton>
      <FaceButton variant="secondary" disabled>
        Sleeping
      </FaceButton>
    </div>
  );
}

export function CursorLookDemo() {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const look = useCursorLook(boxRef, true, 12);
  const isBlinking = useNaturalBlink(true);

  return (
    <div
      ref={boxRef}
      className="flex min-h-[280px] flex-col items-center justify-center gap-6 p-10"
    >
      <div className="flex items-center gap-6">
        <div className="relative flex size-16 items-center justify-center rounded-full border-2 border-foreground bg-card">
          <span
            className="rounded-full bg-foreground transition-all duration-100"
            style={{
              width: 14,
              height: isBlinking ? 3 : 14,
              transform: `translate(${look.x}px, ${look.y}px)`,
            }}
          />
        </div>
        <div className="relative flex size-16 items-center justify-center rounded-full border-2 border-foreground bg-card">
          <span
            className="rounded-full bg-foreground transition-all duration-100"
            style={{
              width: 14,
              height: isBlinking ? 3 : 14,
              transform: `translate(${look.x}px, ${look.y}px)`,
            }}
          />
        </div>
      </div>
      <p className="font-mono text-muted-foreground text-xs">
        look: ({look.x}, {look.y}) · blinking: {String(isBlinking)}
      </p>
    </div>
  );
}

export function FaceTypesDemo() {
  return (
    <div className="space-y-8 p-8">
      <div>
        <h3 className="mb-3 font-semibold text-sm">
          FACE_PRESETS ({FACE_PRESETS.length})
        </h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {FACE_PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="flex items-center gap-3 rounded-lg border bg-card p-3"
            >
              <Face
                size={44}
                collar={false}
                blink={false}
                label=""
                {...preset.config}
              />
              <div className="min-w-0">
                <p className="truncate font-medium text-sm">{preset.name}</p>
                <p className="truncate text-muted-foreground text-xs">
                  {preset.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-semibold text-sm">
          FACE_EXPRESSIONS ({FACE_EXPRESSIONS.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {FACE_EXPRESSIONS.map((expr) => (
            <span
              key={expr.id}
              className="rounded-md border bg-card px-2.5 py-1 font-mono text-xs"
            >
              {expr.id}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
