import * as React from "react";
import { Moon, Sun, ArrowRight } from "lucide-react";
import { Face } from "@/registry/faces/components/face";
import { FaceButton } from "@/registry/faces/components/face-button";
import { FaceAttach } from "@/registry/faces/components/face-attach";
import {
  FACE_EXPRESSIONS,
  type FaceConfig,
  type FaceExpression,
} from "@/registry/faces/lib/face-types";
import { FaceStudio } from "./components/FaceStudio";
import { AttachmentPlayground } from "./components/AttachmentPlayground";
import { RegistryExplorer } from "./components/RegistryExplorer";
import { CopyButton } from "./components/CopyButton";
import { cn } from "@/lib/utils";

const HERO_QUICK_EXPRESSIONS: FaceExpression[] = [
  "happy",
  "excited",
  "thinking",
  "wink",
  "nervous",
  "cool",
  "celebrate",
  "surprised",
];

export default function App() {
  const [darkMode, setDarkMode] = React.useState(false);
  const [heroExpression, setHeroExpression] = React.useState<FaceExpression>("happy");
  const [studioConfig, setStudioConfig] = React.useState<FaceConfig>({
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

  React.useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const heroInstallCmd = "npx shadcn@latest add https://shadcn-faces.vercel.app/r/faces-kit.json";

  return (
    <div className="min-h-screen bg-white text-[#111315] transition-colors duration-200 dark:bg-[#0D0F12] dark:text-[#F4F5F7]">
      {/* Top Bar Contract: Strict 3 Zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-[#E4E6EB] bg-white/95 backdrop-blur-xs dark:border-[#252A34] dark:bg-[#0D0F12]/95">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0 dark:text-[#F4F5F7]"
          >
            Faces
          </a>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C626D] dark:text-[#9AA1AD]"
          >
            <a
              href="#studio"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111315] hover:underline hover:underline-offset-4 dark:hover:text-[#F4F5F7]"
            >
              Studio
            </a>
            <a
              href="#attachments"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111315] hover:underline hover:underline-offset-4 dark:hover:text-[#F4F5F7]"
            >
              Attachments
            </a>
            <a
              href="#gallery"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111315] hover:underline hover:underline-offset-4 dark:hover:text-[#F4F5F7]"
            >
              Expressions
            </a>
            <a
              href="#registry"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111315] hover:underline hover:underline-offset-4 dark:hover:text-[#F4F5F7]"
            >
              Registry
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection("registry")}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-[#111315] px-4 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#23272D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:bg-[#F4F5F7] dark:text-[#111315] dark:hover:bg-[#E2E5EB] cursor-pointer"
            >
              Get Registry
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Editorial Hero Section: Face on Left, Controls & Copy on Right */}
        <section className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Hero Interactive Live Stage (Left) */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E4E6EB] bg-[#F6F7F9] p-6 lg:col-span-5 dark:border-[#252A34] dark:bg-[#15181E]">
              <div className="flex items-center justify-between text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                <span>Move pointer to test eye tracking</span>
                <span className="font-mono">{heroExpression}</span>
              </div>

              <div className="my-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-[#E4E6EB] bg-white py-10 px-6 dark:border-[#252A34] dark:bg-[#0D0F12]">
                <Face
                  expression={heroExpression}
                  hair="classic"
                  accessory="round-glasses"
                  size={168}
                  lookAtCursor
                  blink
                />
              </div>

              <p className="text-center text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                Pure inline SVG · Zero external images
              </p>
            </div>

            {/* Hero Copy & Quick Controls Column (Right) */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C626D] dark:text-[#9AA1AD]">
                  <span>shadcn/ui Registry</span>
                  <span aria-hidden="true">·</span>
                  <span>12 Expressions</span>
                  <span aria-hidden="true">·</span>
                  <span>9 Hairstyles</span>
                  <span aria-hidden="true">·</span>
                  <span>Next.js App Router</span>
                </div>

                <h1
                  className="mt-4 max-w-2xl text-4xl font-bold tracking-tight text-[#111315] sm:text-5xl dark:text-[#F4F5F7]"
                  style={{ textWrap: "balance", lineHeight: 1.08 }}
                >
                  Expressive illustrated faces for any button or element.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C626D] dark:text-[#9AA1AD]">
                  A lightweight monochrome SVG component registry for shadcn/ui. Place configurable characters next to buttons, inputs, or cards—and morph their expressions on hover, press, focus, or disabled states.
                </p>

                {/* Quick Live Mood Switcher & Mini Reactions (Right Side Controls) */}
                <div className="mt-7 rounded-xl border border-[#E4E6EB] bg-[#F6F7F9] p-4 dark:border-[#252A34] dark:bg-[#15181E]">
                  <p className="text-xs font-medium text-[#5C626D] dark:text-[#9AA1AD]">
                    Try an expression
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {HERO_QUICK_EXPRESSIONS.map((expr) => (
                      <button
                        key={expr}
                        type="button"
                        onClick={() => setHeroExpression(expr)}
                        className={cn(
                          "rounded-md border px-2.5 py-1.5 text-xs font-medium capitalize whitespace-nowrap shrink-0 transition-colors cursor-pointer",
                          heroExpression === expr
                            ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] dark:border-[#3B82F6] dark:bg-[#17233B] dark:text-[#93C5FD]"
                            : "border-[#E4E6EB] bg-white text-[#5C626D] hover:text-[#111315] dark:border-[#252A34] dark:bg-[#0D0F12] dark:text-[#9AA1AD] dark:hover:text-[#F4F5F7]"
                        )}
                      >
                        {expr}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#E4E6EB] pt-4 dark:border-[#252A34]">
                    <FaceAttach
                      placement="left"
                      expression="neutral"
                      hoverExpression="wink"
                      activeExpression="celebrate"
                      faceProps={{ hair: "bob", size: 30, collar: false }}
                    >
                      <button
                        type="button"
                        onClick={() => setHeroExpression("wink")}
                        className="rounded-lg border border-[#D8DCE3] bg-white px-3 py-1.5 text-xs font-medium text-[#111315] transition-colors hover:bg-[#F1F3F6] dark:border-[#2C323F] dark:bg-[#0D0F12] dark:text-[#F4F5F7] dark:hover:bg-[#1B1F27] cursor-pointer whitespace-nowrap"
                      >
                        Hover me
                      </button>
                    </FaceAttach>

                    <FaceAttach
                      placement="right"
                      expression="neutral"
                      hoverExpression="nervous"
                      activeExpression="surprised"
                      faceProps={{ hair: "spiky", size: 30, collar: false, tone: "crimson" }}
                    >
                      <button
                        type="button"
                        onClick={() => setHeroExpression("nervous")}
                        className="rounded-lg border border-[#FECACA] bg-white px-3 py-1.5 text-xs font-medium text-[#B91C1C] transition-colors hover:bg-[#FEF2F2] dark:border-[#4C1D24] dark:bg-[#0D0F12] dark:text-[#FCA5A5] dark:hover:bg-[#1E1315] cursor-pointer whitespace-nowrap"
                      >
                        Careful action
                      </button>
                    </FaceAttach>
                  </div>
                </div>

                {/* Primary Interactive Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <FaceButton
                    size="lg"
                    facePlacement="left"
                    expression="happy"
                    hoverExpression="excited"
                    activeExpression="celebrate"
                    faceProps={{
                      hair: "classic",
                      accessory: "round-glasses",
                      lookAtCursor: true,
                    }}
                    onClick={() => scrollToSection("studio")}
                  >
                    Open Face Studio
                  </FaceButton>

                  <button
                    type="button"
                    onClick={() => scrollToSection("attachments")}
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#D8DCE3] bg-white px-5 text-sm font-medium text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F6F7F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2C323F] dark:bg-[#15181E] dark:text-[#F4F5F7] dark:hover:bg-[#1C212A] cursor-pointer"
                  >
                    <span>Try Attachments</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDarkMode((d) => !d)}
                    aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#D8DCE3] bg-white px-3.5 text-xs font-medium text-[#5C626D] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F6F7F9] hover:text-[#111315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2C323F] dark:bg-[#15181E] dark:text-[#9AA1AD] dark:hover:bg-[#1C212A] dark:hover:text-[#F4F5F7] cursor-pointer"
                  >
                    {darkMode ? (
                      <>
                        <Sun className="h-4 w-4" aria-hidden="true" />
                        <span>Paper</span>
                      </>
                    ) : (
                      <>
                        <Moon className="h-4 w-4" aria-hidden="true" />
                        <span>Dark</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Quick CLI Copy Strip */}
              <div className="mt-8 flex items-center justify-between gap-3 rounded-xl border border-[#E4E6EB] bg-[#F6F7F9] px-4 py-3 dark:border-[#252A34] dark:bg-[#15181E]">
                <code className="truncate font-mono text-xs text-[#111315] dark:text-[#E6E8EE]">
                  {heroInstallCmd}
                </code>
                <CopyButton value={heroInstallCmd} label="Copy CLI" />
              </div>
            </div>
          </div>

          {/* 4-Column Registry Fact Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#E4E6EB] pt-8 sm:grid-cols-4 dark:border-[#252A34]">
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#111315] dark:text-[#F4F5F7]">
                12
              </p>
              <p className="mt-1 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                Configurable expressions
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#111315] dark:text-[#F4F5F7]">
                6
              </p>
              <p className="mt-1 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                Installable registry items
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#111315] dark:text-[#F4F5F7]">
                0 KB
              </p>
              <p className="mt-1 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                External image assets (pure SVG)
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#111315] dark:text-[#F4F5F7]">
                6
              </p>
              <p className="mt-1 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                Element attachment placements
              </p>
            </div>
          </div>
        </section>

        {/* Section 1: Interactive Face Studio */}
        <FaceStudio config={studioConfig} onChange={setStudioConfig} />

        {/* Section 2: Element Attachments Playground */}
        <AttachmentPlayground baseConfig={studioConfig} />

        {/* Section 3: Complete 12-Expression Specimen Sheet */}
        <section
          id="gallery"
          className="scroll-mt-20 border-t border-[#E4E6EB] py-16 dark:border-[#252A34]"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium text-[#5C626D] dark:text-[#9AA1AD]">
                  03. Expression Specimen Sheet
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#111315] sm:text-3xl dark:text-[#F4F5F7]">
                  All 12 moods with your current styling
                </h2>
              </div>
              <p className="text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                Click any specimen to load it in the Face Studio
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {FACE_EXPRESSIONS.map((item) => {
                const isSelected = studioConfig.expression === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setStudioConfig((prev) => ({ ...prev, expression: item.id }));
                      scrollToSection("studio");
                    }}
                    className={cn(
                      "group flex flex-col items-center rounded-xl border p-5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer",
                      isSelected
                        ? "border-[#2563EB] bg-[#EFF6FF]/60 dark:border-[#3B82F6] dark:bg-[#17233B]/40"
                        : "border-[#E4E6EB] bg-white hover:border-[#B6BCC8] hover:bg-[#F6F7F9] dark:border-[#252A34] dark:bg-[#15181E] dark:hover:border-[#3B4252] dark:hover:bg-[#1B2029]"
                    )}
                  >
                    <div className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      <Face
                        expression={item.id}
                        hair={studioConfig.hair}
                        accessory={studioConfig.accessory}
                        facialHair={studioConfig.facialHair}
                        tone={studioConfig.tone}
                        collar={studioConfig.collar}
                        frame={studioConfig.frame}
                        blink={false}
                        size={76}
                        label=""
                      />
                    </div>
                    <span className="mt-3 font-mono text-xs font-medium text-[#111315] dark:text-[#F4F5F7]">
                      {item.id}
                    </span>
                    <span className="mt-0.5 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                      {item.cue}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Complete shadcn/ui Registry Inspector & Exporter */}
        <RegistryExplorer />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4E6EB] bg-white py-10 dark:border-[#252A34] dark:bg-[#0D0F12]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Face
              expression="happy"
              hair="classic"
              accessory="round-glasses"
              size={28}
              collar={false}
              blink={false}
              label=""
            />
            <span className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
              Faces
            </span>
            <span className="text-xs text-[#5C626D] dark:text-[#9AA1AD]">
              Expressive shadcn/ui component registry
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
            <a href="#studio" className="hover:text-[#111315] dark:hover:text-[#F4F5F7]">
              Studio
            </a>
            <a href="#attachments" className="hover:text-[#111315] dark:hover:text-[#F4F5F7]">
              Attachments
            </a>
            <a href="#registry" className="hover:text-[#111315] dark:hover:text-[#F4F5F7]">
              registry.json
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
