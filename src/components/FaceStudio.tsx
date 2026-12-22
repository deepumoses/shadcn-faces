import * as React from "react";
import { Shuffle, RotateCcw } from "lucide-react";
import { Face } from "@/registry/faces/components/face";
import {
  FACE_ACCESSORIES,
  FACE_EXPRESSIONS,
  FACE_FACIAL_HAIR,
  FACE_HAIRSTYLES,
  FACE_PRESETS,
  FACE_TONES,
  type FaceAccessory,
  type FaceConfig,
  type FaceExpression,
  type FaceFacialHair,
  type FaceFrame,
  type FaceHairStyle,
  type FaceTone,
} from "@/registry/faces/lib/face-types";
import { CopyButton } from "./CopyButton";
import { cn } from "@/lib/utils";

interface FaceStudioProps {
  config: FaceConfig;
  onChange: React.Dispatch<React.SetStateAction<FaceConfig>>;
}

export function FaceStudio({ config, onChange }: FaceStudioProps) {
  const [previewSize, setPreviewSize] = React.useState<number>(176);
  const [canvasBackdrop, setCanvasBackdrop] = React.useState<"light" | "dark">("light");

  const update = <K extends keyof FaceConfig>(key: K, value: FaceConfig[K]) => {
    onChange((prev) => ({ ...prev, [key]: value }));
  };

  const handleRandomize = () => {
    const pick = <T,>(arr: readonly T[]): T =>
      arr[Math.floor(Math.random() * arr.length)];
    onChange((prev) => ({
      ...prev,
      expression: pick(FACE_EXPRESSIONS).id,
      hair: pick(FACE_HAIRSTYLES).id,
      accessory: pick(FACE_ACCESSORIES).id,
      facialHair: pick(FACE_FACIAL_HAIR).id,
      tone: pick(Object.keys(FACE_TONES) as FaceTone[]),
    }));
  };

  const handleReset = () => {
    onChange({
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
    setPreviewSize(176);
    setCanvasBackdrop("light");
  };

  const jsxSnippet = React.useMemo(() => {
    const props: string[] = [];
    props.push(`expression="${config.expression}"`);
    if (config.hair !== "classic") props.push(`hair="${config.hair}"`);
    if (config.accessory !== "none") props.push(`accessory="${config.accessory}"`);
    if (config.facialHair !== "none") props.push(`facialHair="${config.facialHair}"`);
    if (config.tone !== "ink") props.push(`tone="${config.tone}"`);
    if (config.frame !== "none") props.push(`frame="${config.frame}"`);
    if (!config.collar) props.push(`collar={false}`);
    if (config.lookAtCursor) props.push(`lookAtCursor`);
    if (!config.blink) props.push(`blink={false}`);
    if (config.flip) props.push(`flip`);
    if (previewSize !== 48) props.push(`size={${previewSize}}`);

    if (props.length <= 3) {
      return `<Face ${props.join(" ")} />`;
    }
    return `<Face\n  ${props.join("\n  ")}\n/>`;
  }, [config, previewSize]);

  const activeExpressionMeta = FACE_EXPRESSIONS.find((e) => e.id === config.expression);

  return (
    <section
      id="studio"
      className="scroll-mt-20 border-t border-[#E4E6EB] py-16 dark:border-[#252A34]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div>
          <p className="text-xs font-medium text-[#5C626D] dark:text-[#9AA1AD]">
            01. Interactive Face Studio
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#111315] sm:text-3xl dark:text-[#F4F5F7]">
            Configure every trait and expression
          </h2>
        </div>

        {/* 2-Column Studio Grid: Pure Face on Left, ALL Controls on Right */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Face Canvas + Live JSX Output */}
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#E4E6EB] dark:border-[#252A34]">
              <div
                className={cn(
                  "relative flex min-h-[380px] flex-col items-center justify-center p-10 transition-colors duration-200",
                  canvasBackdrop === "light"
                    ? "bg-white text-[#111315]"
                    : "bg-[#12151B] text-[#F4F5F7]"
                )}
                style={{
                  backgroundImage:
                    canvasBackdrop === "light"
                      ? "radial-gradient(#D8DCE3 1px, transparent 1px)"
                      : "radial-gradient(#262C38 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              >
                <Face
                  expression={config.expression}
                  hair={config.hair}
                  accessory={config.accessory}
                  facialHair={config.facialHair}
                  tone={config.tone}
                  frame={config.frame}
                  collar={config.collar}
                  lookAtCursor={config.lookAtCursor}
                  blink={config.blink}
                  flip={config.flip}
                  size={previewSize}
                  surface={canvasBackdrop === "light" ? "paper" : "inverted"}
                />

                <p
                  className={cn(
                    "mt-6 text-xs",
                    canvasBackdrop === "light" ? "text-[#5C626D]" : "text-[#9AA1AD]"
                  )}
                >
                  {activeExpressionMeta?.label} · {activeExpressionMeta?.cue} ·{" "}
                  <span className="font-mono tabular-nums">{previewSize}px</span>
                </p>
              </div>
            </div>

            {/* Live JSX Code Block */}
            <div className="overflow-hidden rounded-xl border border-[#E4E6EB] bg-[#F6F7F9] dark:border-[#252A34] dark:bg-[#15181E]">
              <div className="flex items-center justify-between border-b border-[#E4E6EB] px-4 py-2.5 dark:border-[#252A34]">
                <span className="font-mono text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                  JSX Output
                </span>
                <CopyButton value={jsxSnippet} label="Copy JSX" />
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#111315] dark:text-[#E6E8EE]">
                <code>{jsxSnippet}</code>
              </pre>
            </div>
          </div>

          {/* Right Column: ALL Face Controls */}
          <div className="flex flex-col gap-7 rounded-xl border border-[#E4E6EB] bg-white p-6 lg:col-span-7 dark:border-[#252A34] dark:bg-[#15181E]">
            {/* Quick Actions & Presets */}
            <div className="border-b border-[#E4E6EB] pb-6 dark:border-[#252A34]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                  Presets
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRandomize}
                    className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#D8DCE3] bg-white px-3 text-xs font-medium text-[#111315] transition-colors hover:bg-[#F6F7F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2C323F] dark:bg-[#11141A] dark:text-[#F4F5F7] dark:hover:bg-[#1D222B] cursor-pointer"
                  >
                    <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Randomize</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#D8DCE3] bg-white px-3 text-xs font-medium text-[#5C626D] transition-colors hover:bg-[#F6F7F9] hover:text-[#111315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#2C323F] dark:bg-[#11141A] dark:text-[#9AA1AD] dark:hover:bg-[#1D222B] dark:hover:text-[#F4F5F7] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {FACE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChange((prev) => ({ ...prev, ...preset.config }))}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#E4E6EB] bg-white px-3 py-1.5 text-xs font-medium text-[#111315] transition-colors hover:border-[#111315] hover:bg-[#F6F7F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#252A34] dark:bg-[#11141A] dark:text-[#F4F5F7] dark:hover:border-[#525A69] dark:hover:bg-[#1C2029] cursor-pointer"
                  >
                    <Face
                      size={22}
                      collar={false}
                      blink={false}
                      label=""
                      expression={preset.config.expression}
                      hair={preset.config.hair}
                      accessory={preset.config.accessory}
                      facialHair={preset.config.facialHair}
                      tone={preset.config.tone}
                    />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Expression Grid */}
            <div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                  Expression
                </h3>
                <span className="text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                  12 configurable states
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {FACE_EXPRESSIONS.map((item) => {
                  const selected = config.expression === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => update("expression", item.id as FaceExpression)}
                      aria-pressed={selected}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer",
                        selected
                          ? "border-[#2563EB] bg-[#EFF6FF] text-[#111315] dark:border-[#3B82F6] dark:bg-[#17233B] dark:text-[#F4F5F7]"
                          : "border-[#E4E6EB] bg-white text-[#111315] hover:border-[#B6BCC8] hover:bg-[#F6F7F9] dark:border-[#252A34] dark:bg-[#11141A] dark:text-[#F4F5F7] dark:hover:border-[#3B4252] dark:hover:bg-[#171B23]"
                      )}
                    >
                      <Face
                        expression={item.id}
                        hair={config.hair}
                        tone={config.tone}
                        collar={false}
                        blink={false}
                        size={28}
                        label=""
                      />
                      <span className="truncate text-xs font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hairstyle Picker */}
            <div>
              <h3 className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                Hairstyle
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {FACE_HAIRSTYLES.map((item) => {
                  const selected = config.hair === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => update("hair", item.id as FaceHairStyle)}
                      aria-pressed={selected}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer",
                        selected
                          ? "border-[#111315] bg-[#111315] text-white dark:border-[#F4F5F7] dark:bg-[#F4F5F7] dark:text-[#111315]"
                          : "border-[#E4E6EB] bg-white text-[#3B4049] hover:border-[#B6BCC8] hover:bg-[#F6F7F9] dark:border-[#252A34] dark:bg-[#11141A] dark:text-[#C4C9D4] dark:hover:bg-[#191D26]"
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accessory Picker */}
            <div>
              <h3 className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                Eyewear &amp; Accents
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {FACE_ACCESSORIES.map((item) => {
                  const selected = config.accessory === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => update("accessory", item.id as FaceAccessory)}
                      aria-pressed={selected}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer",
                        selected
                          ? "border-[#111315] bg-[#111315] text-white dark:border-[#F4F5F7] dark:bg-[#F4F5F7] dark:text-[#111315]"
                          : "border-[#E4E6EB] bg-white text-[#3B4049] hover:border-[#B6BCC8] hover:bg-[#F6F7F9] dark:border-[#252A34] dark:bg-[#11141A] dark:text-[#C4C9D4] dark:hover:bg-[#191D26]"
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Facial Hair & Ink Tone Split */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                  Facial Hair
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {FACE_FACIAL_HAIR.map((item) => {
                    const selected = config.facialHair === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => update("facialHair", item.id as FaceFacialHair)}
                        aria-pressed={selected}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer",
                          selected
                            ? "border-[#111315] bg-[#111315] text-white dark:border-[#F4F5F7] dark:bg-[#F4F5F7] dark:text-[#111315]"
                            : "border-[#E4E6EB] bg-white text-[#3B4049] hover:border-[#B6BCC8] hover:bg-[#F6F7F9] dark:border-[#252A34] dark:bg-[#11141A] dark:text-[#C4C9D4] dark:hover:bg-[#191D26]"
                        )}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                  Ink Palette
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(Object.keys(FACE_TONES) as FaceTone[]).map((toneKey) => {
                    const toneSpec = FACE_TONES[toneKey];
                    const selected = config.tone === toneKey;
                    return (
                      <button
                        key={toneKey}
                        type="button"
                        onClick={() => update("tone", toneKey)}
                        aria-pressed={selected}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer",
                          selected
                            ? "border-[#2563EB] bg-[#EFF6FF] text-[#111315] dark:border-[#3B82F6] dark:bg-[#17233B] dark:text-[#F4F5F7]"
                            : "border-[#E4E6EB] bg-white text-[#3B4049] hover:border-[#B6BCC8] hover:bg-[#F6F7F9] dark:border-[#252A34] dark:bg-[#11141A] dark:text-[#C4C9D4] dark:hover:bg-[#191D26]"
                        )}
                      >
                        <span
                          className="h-3 w-3 rounded-sm border border-black/15"
                          style={{ backgroundColor: toneSpec.ink }}
                          aria-hidden="true"
                        />
                        <span>{toneSpec.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Scale, Behavior, Frame & Canvas Controls */}
            <div className="border-t border-[#E4E6EB] pt-6 dark:border-[#252A34]">
              <h3 className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                Display &amp; Behavior
              </h3>

              <div className="mt-4 flex items-center justify-between gap-4">
                <label
                  htmlFor="face-size-slider"
                  className="text-xs font-medium text-[#5C626D] whitespace-nowrap dark:text-[#9AA1AD]"
                >
                  Scale
                </label>
                <input
                  id="face-size-slider"
                  type="range"
                  min={24}
                  max={200}
                  step={4}
                  value={previewSize}
                  onChange={(e) => setPreviewSize(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-[#2563EB]"
                />
                <span className="w-12 text-right font-mono text-xs tabular-nums text-[#111315] dark:text-[#F4F5F7]">
                  {previewSize}px
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { key: "lookAtCursor", label: "Track Cursor" },
                      { key: "blink", label: "Idle Blink" },
                      { key: "collar", label: "Collar" },
                      { key: "flip", label: "Mirror" },
                    ] as const
                  ).map((toggle) => {
                    const active = config[toggle.key];
                    return (
                      <button
                        key={toggle.key}
                        type="button"
                        onClick={() => update(toggle.key, !active)}
                        aria-pressed={active}
                        className={cn(
                          "rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                          active
                            ? "border-[#111315] bg-[#111315] text-white dark:border-[#F4F5F7] dark:bg-[#F4F5F7] dark:text-[#111315]"
                            : "border-[#D8DCE3] bg-white text-[#5C626D] hover:text-[#111315] dark:border-[#2C323F] dark:bg-[#11141A] dark:text-[#9AA1AD] dark:hover:text-[#F4F5F7]"
                        )}
                      >
                        {toggle.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Frame selector (none / squircle only — circle removed) */}
                  <div className="flex items-center gap-1 rounded-md border border-[#E4E6EB] bg-[#F6F7F9] p-0.5 dark:border-[#252A34] dark:bg-[#11141A]">
                    {(["none", "squircle"] as FaceFrame[]).map((fr) => (
                      <button
                        key={fr}
                        type="button"
                        onClick={() => update("frame", fr)}
                        className={cn(
                          "rounded px-2.5 py-1 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                          config.frame === fr
                            ? "bg-white text-[#111315] shadow-xs dark:bg-[#232833] dark:text-[#F4F5F7]"
                            : "text-[#5C626D] hover:text-[#111315] dark:text-[#9AA1AD]"
                        )}
                      >
                        {fr}
                      </button>
                    ))}
                  </div>

                  {/* Canvas Backdrop toggle */}
                  <div className="flex items-center gap-1 rounded-md border border-[#E4E6EB] bg-[#F6F7F9] p-0.5 dark:border-[#252A34] dark:bg-[#11141A]">
                    {(["light", "dark"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setCanvasBackdrop(mode)}
                        className={cn(
                          "rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                          canvasBackdrop === mode
                            ? "bg-white text-[#111315] shadow-xs dark:bg-[#232833] dark:text-[#F4F5F7]"
                            : "text-[#5C626D] hover:text-[#111315] dark:text-[#9AA1AD]"
                        )}
                      >
                        {mode === "light" ? "Paper" : "Dark"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
