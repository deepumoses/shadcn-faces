"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { ColorBlock } from "@/app/(registry)/tokens/color-block";
import { FontBlock } from "@/app/(registry)/tokens/font-block";
import { Button } from "@/components/ui/button";
import { Face } from "@/components/ui/face";
import { FACE_EXPRESSIONS, FACE_TONES, type FaceTone } from "@/lib/face-types";

export default function TokensPage() {
  return (
    <div className="container max-w-5xl p-5 md:p-10">
      <div className="mb-8">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 size-4" />
            Back to Home
          </Link>
        </Button>

        <h1 className="font-display font-bold text-3xl tracking-tight">
          Design Tokens
        </h1>
        <p className="mt-1 text-muted-foreground">
          Core theme tokens, typography, ink palettes, and expression specimens
          for the Faces registry.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="mb-4 font-semibold text-xl">Fonts</h2>
        <div className="grid grid-cols-1 gap-4">
          <FontBlock className="font-sans" />
          <FontBlock className="font-display" />
          <FontBlock className="font-mono" />
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-semibold text-xl">Face Ink Palettes</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(FACE_TONES) as FaceTone[]).map((toneKey) => {
            const tone = FACE_TONES[toneKey];
            return (
              <div
                key={toneKey}
                className="flex items-center gap-4 rounded-lg border bg-card p-4"
              >
                <Face
                  expression="happy"
                  hair="classic"
                  tone={toneKey}
                  collar={false}
                  blink={false}
                  size={48}
                  label=""
                />
                <div className="min-w-0 text-xs">
                  <p className="font-semibold text-sm">{tone.label}</p>
                  <p className="font-mono text-muted-foreground">
                    {toneKey} · {tone.ink}
                  </p>
                  <p className="font-mono text-muted-foreground">
                    dark: {tone.darkInk}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-semibold text-xl">Expression Specimens</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {FACE_EXPRESSIONS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center rounded-lg border bg-card p-4 text-center"
            >
              <Face
                expression={item.id}
                hair="classic"
                accessory="round-glasses"
                blink={false}
                size={64}
                label=""
              />
              <span className="mt-2 font-mono text-xs font-medium">
                {item.id}
              </span>
              <span className="text-muted-foreground text-xs">{item.cue}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-semibold text-xl">Primary Theme</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ColorBlock name="Background" className="bg-background" />
          <ColorBlock name="Foreground" className="bg-foreground" />
          <ColorBlock name="Primary" className="bg-primary" />
          <ColorBlock
            name="Primary Foreground"
            className="bg-primary-foreground"
          />
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-semibold text-xl">UI Surface Tokens</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ColorBlock name="Card" className="bg-card" />
          <ColorBlock name="Muted" className="bg-muted" />
          <ColorBlock name="Accent" className="bg-accent" />
          <ColorBlock name="Border" className="bg-border" />
        </div>
      </section>
    </div>
  );
}
