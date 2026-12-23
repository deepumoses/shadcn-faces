"use client";

import { Face } from "@/components/ui/face";
import { FACE_PRESETS } from "@/lib/face-types";

export function FaceAvatarStack() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex -space-x-3">
        {FACE_PRESETS.slice(0, 5).map((preset) => (
          <div
            key={preset.id}
            title={`${preset.name} — ${preset.role}`}
            className="rounded-xl bg-background p-0.5 ring-2 ring-background transition-transform duration-150 hover:z-10 hover:-translate-y-1 hover:scale-110"
          >
            <Face
              size={44}
              frame="squircle"
              collar
              blink={false}
              label={preset.name}
              {...preset.config}
            />
          </div>
        ))}
        <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-muted font-mono font-medium text-muted-foreground text-xs ring-2 ring-background">
          +8
        </div>
      </div>
      <p className="text-muted-foreground text-xs">
        Hover any avatar to inspect the team
      </p>
    </div>
  );
}
