"use client";

import { Face } from "@/components/ui/face";

export function RegistryLogo() {
  return (
    <div className="flex items-center gap-2">
      <Face
        expression="happy"
        hair="classic"
        accessory="round-glasses"
        size={28}
        collar={false}
        blink={false}
        label=""
      />
      <span className="font-display font-bold text-lg tracking-tight">
        Faces
      </span>
    </div>
  );
}
