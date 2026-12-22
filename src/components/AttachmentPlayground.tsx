import * as React from "react";
import { FaceAttach } from "@/registry/faces/components/face-attach";
import { FaceButton } from "@/registry/faces/components/face-button";
import {
  FACE_EXPRESSIONS,
  type FaceConfig,
  type FaceExpression,
  type FacePlacement,
} from "@/registry/faces/lib/face-types";
import { CopyButton } from "./CopyButton";
import { cn } from "@/lib/utils";

interface AttachmentPlaygroundProps {
  baseConfig: FaceConfig;
}

const PLACEMENT_OPTIONS: { id: FacePlacement; label: string }[] = [
  { id: "left", label: "Left" },
  { id: "right", label: "Right" },
  { id: "peek-top", label: "Peek Top" },
  { id: "peek-right", label: "Peek Right" },
  { id: "top", label: "Above" },
  { id: "bottom-right", label: "Corner" },
];

type DemoElementKind = "primary-button" | "destructive-button" | "input" | "card";

export function AttachmentPlayground({ baseConfig }: AttachmentPlaygroundProps) {
  const [placement, setPlacement] = React.useState<FacePlacement>("peek-top");
  const [idleExpr, setIdleExpr] = React.useState<FaceExpression>("neutral");
  const [hoverExpr, setHoverExpr] = React.useState<FaceExpression>("excited");
  const [activeExpr, setActiveExpr] = React.useState<FaceExpression>("celebrate");
  const [elementKind, setElementKind] = React.useState<DemoElementKind>("primary-button");
  const [playgroundClicks, setPlaygroundClicks] = React.useState(0);

  // Recipe states
  const [deployCount, setDeployCount] = React.useState(0);
  const [deleteConfirm, setDeleteConfirm] = React.useState(false);
  const [smartQuery, setSmartQuery] = React.useState("");
  const [maintenanceLocked, setMaintenanceLocked] = React.useState(true);

  const smartExpression: FaceExpression = React.useMemo(() => {
    const trimmed = smartQuery.trim().toLowerCase();
    if (!trimmed) return "neutral";
    if (trimmed.includes("error") || trimmed.includes("bug") || trimmed.includes("fail")) {
      return "nervous";
    }
    if (trimmed.length >= 6) return "happy";
    return "thinking";
  }, [smartQuery]);

  const attachCode = React.useMemo(() => {
    const faceAttrs: string[] = [];
    if (baseConfig.hair !== "classic") faceAttrs.push(`hair: "${baseConfig.hair}"`);
    if (baseConfig.accessory !== "none") faceAttrs.push(`accessory: "${baseConfig.accessory}"`);
    if (baseConfig.facialHair !== "none") faceAttrs.push(`facialHair: "${baseConfig.facialHair}"`);
    if (baseConfig.tone !== "ink") faceAttrs.push(`tone: "${baseConfig.tone}"`);
    if (baseConfig.lookAtCursor) faceAttrs.push(`lookAtCursor: true`);

    const facePropsLine =
      faceAttrs.length > 0 ? `\n  faceProps={{ ${faceAttrs.join(", ")} }}` : "";

    const childSnippet =
      elementKind === "primary-button"
        ? `  <button className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white">\n    Publish Changes\n  </button>`
        : elementKind === "destructive-button"
          ? `  <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white">\n    Delete Workspace\n  </button>`
          : elementKind === "input"
            ? `  <input\n    type="text"\n    placeholder="Type a workspace name..."\n    className="h-10 w-64 rounded-lg border px-3 text-sm"\n  />`
            : `  <div className="rounded-xl border bg-white p-4 text-sm">\n    <p className="font-medium">Weekly digest ready</p>\n    <p className="text-xs text-neutral-500">4 updates since Tuesday</p>\n  </div>`;

    return `<FaceAttach
  placement="${placement}"
  expression="${idleExpr}"
  hoverExpression="${hoverExpr}"
  activeExpression="${activeExpr}"${elementKind === "input" ? '\n  focusExpression="thinking"' : ""}${facePropsLine}
>
${childSnippet}
</FaceAttach>`;
  }, [placement, idleExpr, hoverExpr, activeExpr, elementKind, baseConfig]);

  return (
    <section
      id="attachments"
      className="scroll-mt-20 border-t border-[#E4E6EB] bg-[#F6F7F9]/60 py-16 dark:border-[#252A34] dark:bg-[#11141A]/60"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#5C626D] dark:text-[#9AA1AD]">
            02. Element Attachments
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#111315] sm:text-3xl dark:text-[#F4F5F7]">
            Attach reactive faces to any button, input, or card
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C626D] dark:text-[#9AA1AD]">
            Wrap any element with <code className="font-mono text-xs text-[#111315] dark:text-[#F4F5F7]">FaceAttach</code> or drop in{" "}
            <code className="font-mono text-xs text-[#111315] dark:text-[#F4F5F7]">FaceButton</code>. Expressions respond automatically to hover, press, focus, and disabled states.
          </p>
        </div>

        {/* Interactive Attachment Workbench: Face Preview Left, Controls Right */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Preview & Code Column (Left) */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-[#E4E6EB] bg-white p-8 dark:border-[#252A34] dark:bg-[#15181E]">
              <p className="mb-6 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                Hover, press, or focus the element below to test transitions
              </p>

              <FaceAttach
                placement={placement}
                expression={idleExpr}
                hoverExpression={hoverExpr}
                activeExpression={activeExpr}
                focusExpression={elementKind === "input" ? "thinking" : undefined}
                faceProps={{
                  hair: baseConfig.hair,
                  accessory: baseConfig.accessory,
                  facialHair: baseConfig.facialHair,
                  tone: baseConfig.tone,
                  lookAtCursor: baseConfig.lookAtCursor,
                  blink: baseConfig.blink,
                  size: placement === "peek-top" ? 44 : 40,
                }}
              >
                {elementKind === "primary-button" && (
                  <button
                    type="button"
                    onClick={() => setPlaygroundClicks((c) => c + 1)}
                    className="inline-flex h-11 items-center justify-center rounded-lg bg-[#111315] px-5 text-sm font-medium text-white transition-colors hover:bg-[#242931] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:bg-[#F4F5F7] dark:text-[#111315] dark:hover:bg-[#E2E5EB] cursor-pointer whitespace-nowrap"
                  >
                    Publish Changes
                    {playgroundClicks > 0 && (
                      <span className="ml-2 font-mono text-xs opacity-75 tabular-nums">
                        ({playgroundClicks})
                      </span>
                    )}
                  </button>
                )}

                {elementKind === "destructive-button" && (
                  <button
                    type="button"
                    onClick={() => setPlaygroundClicks((c) => c + 1)}
                    className="inline-flex h-11 items-center justify-center rounded-lg bg-[#DC2626] px-5 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap"
                  >
                    Delete Workspace
                  </button>
                )}

                {elementKind === "input" && (
                  <input
                    type="text"
                    placeholder="Type a workspace name..."
                    aria-label="Workspace name demo"
                    className="h-10 w-64 rounded-lg border border-[#D8DCE3] bg-white px-3.5 text-sm text-[#111315] placeholder:text-[#8E95A2] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#2C323F] dark:bg-[#0D0F12] dark:text-[#F4F5F7]"
                  />
                )}

                {elementKind === "card" && (
                  <div className="w-72 rounded-xl border border-[#E4E6EB] bg-[#F6F7F9] p-4 text-left dark:border-[#252A34] dark:bg-[#11141A]">
                    <p className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                      Weekly digest ready
                    </p>
                    <p className="mt-1 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                      4 documentation updates merged since Tuesday.
                    </p>
                  </div>
                )}
              </FaceAttach>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E4E6EB] bg-white dark:border-[#252A34] dark:bg-[#15181E]">
              <div className="flex items-center justify-between border-b border-[#E4E6EB] bg-[#F6F7F9] px-4 py-2.5 dark:border-[#252A34] dark:bg-[#11141A]">
                <span className="font-mono text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                  FaceAttach Usage
                </span>
                <CopyButton value={attachCode} label="Copy Snippet" />
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#111315] dark:text-[#E6E8EE]">
                <code>{attachCode}</code>
              </pre>
            </div>
          </div>

          {/* Controls Column (Right) */}
          <div className="flex flex-col gap-5 rounded-xl border border-[#E4E6EB] bg-white p-5 lg:col-span-5 dark:border-[#252A34] dark:bg-[#15181E]">
            <div>
              <span className="text-xs font-semibold text-[#111315] dark:text-[#F4F5F7]">
                Target Element
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "primary-button", label: "Primary Button" },
                    { id: "destructive-button", label: "Danger Button" },
                    { id: "input", label: "Text Input" },
                    { id: "card", label: "Notice Card" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setElementKind(item.id);
                      if (item.id === "destructive-button") {
                        setIdleExpr("neutral");
                        setHoverExpr("nervous");
                        setActiveExpr("surprised");
                      } else if (item.id === "input") {
                        setPlacement("right");
                        setIdleExpr("neutral");
                        setHoverExpr("thinking");
                        setActiveExpr("happy");
                      } else {
                        setIdleExpr("neutral");
                        setHoverExpr("excited");
                        setActiveExpr("celebrate");
                      }
                    }}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                      elementKind === item.id
                        ? "border-[#111315] bg-[#111315] text-white dark:border-[#F4F5F7] dark:bg-[#F4F5F7] dark:text-[#111315]"
                        : "border-[#E4E6EB] bg-white text-[#3B4049] hover:bg-[#F6F7F9] dark:border-[#252A34] dark:bg-[#11141A] dark:text-[#C4C9D4]"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-[#111315] dark:text-[#F4F5F7]">
                Placement
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PLACEMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPlacement(opt.id)}
                    className={cn(
                      "rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer",
                      placement === opt.id
                        ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] dark:border-[#3B82F6] dark:bg-[#17233B] dark:text-[#93C5FD]"
                        : "border-[#E4E6EB] bg-white text-[#5C626D] hover:text-[#111315] dark:border-[#252A34] dark:bg-[#11141A] dark:text-[#9AA1AD]"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="idle-expression"
                  className="block text-xs font-medium text-[#5C626D] dark:text-[#9AA1AD]"
                >
                  Idle
                </label>
                <select
                  id="idle-expression"
                  value={idleExpr}
                  onChange={(e) => setIdleExpr(e.target.value as FaceExpression)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-[#D8DCE3] bg-white px-2.5 text-xs font-medium text-[#111315] focus:border-[#2563EB] focus:outline-none dark:border-[#2C323F] dark:bg-[#11141A] dark:text-[#F4F5F7]"
                >
                  {FACE_EXPRESSIONS.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="hover-expression"
                  className="block text-xs font-medium text-[#5C626D] dark:text-[#9AA1AD]"
                >
                  On Hover
                </label>
                <select
                  id="hover-expression"
                  value={hoverExpr}
                  onChange={(e) => setHoverExpr(e.target.value as FaceExpression)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-[#D8DCE3] bg-white px-2.5 text-xs font-medium text-[#111315] focus:border-[#2563EB] focus:outline-none dark:border-[#2C323F] dark:bg-[#11141A] dark:text-[#F4F5F7]"
                >
                  {FACE_EXPRESSIONS.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="active-expression"
                  className="block text-xs font-medium text-[#5C626D] dark:text-[#9AA1AD]"
                >
                  On Press
                </label>
                <select
                  id="active-expression"
                  value={activeExpr}
                  onChange={(e) => setActiveExpr(e.target.value as FaceExpression)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-[#D8DCE3] bg-white px-2.5 text-xs font-medium text-[#111315] focus:border-[#2563EB] focus:outline-none dark:border-[#2C323F] dark:bg-[#11141A] dark:text-[#F4F5F7]"
                >
                  {FACE_EXPRESSIONS.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="text-xs text-[#5C626D] dark:text-[#9AA1AD]">
              Inherits your selected hairstyle, eyewear, and ink tone from the Face Studio above.
            </p>
          </div>
        </div>

        {/* 4 Real-World Interactive UI Recipes */}
        <div className="mt-12">
          <div className="flex items-baseline justify-between">
            <h3 className="text-base font-semibold text-[#111315] dark:text-[#F4F5F7]">
              Ready-to-drop UI patterns
            </h3>
            <span className="text-xs text-[#5C626D] dark:text-[#9AA1AD]">
              Interactive live examples
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Recipe 1: Peeking Launch Button */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E4E6EB] bg-white p-6 dark:border-[#252A34] dark:bg-[#15181E]">
              <div>
                <p className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                  Peeking Action Button
                </p>
                <p className="mt-1 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                  Peeks over the top edge on hover and celebrates when shipped.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4">
                <FaceButton
                  facePlacement="peek-top"
                  expression="neutral"
                  hoverExpression="excited"
                  activeExpression="celebrate"
                  faceProps={{ hair: "beanie", accessory: "blush", lookAtCursor: true }}
                  onClick={() => setDeployCount((n) => n + 1)}
                >
                  Ship Release
                </FaceButton>
                <span className="font-mono text-xs tabular-nums text-[#5C626D] dark:text-[#9AA1AD]">
                  {deployCount === 0
                    ? "Hover or click"
                    : `Shipped ${deployCount} ${deployCount === 1 ? "time" : "times"}`}
                </span>
              </div>
            </div>

            {/* Recipe 2: Nervous Destructive Action */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E4E6EB] bg-white p-6 dark:border-[#252A34] dark:bg-[#15181E]">
              <div>
                <p className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                  Destructive Confirmation
                </p>
                <p className="mt-1 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                  Subtle emotional cue turns nervous on hover and surprised on click.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4">
                <FaceButton
                  variant="destructive"
                  facePlacement="left"
                  expression={deleteConfirm ? "surprised" : "neutral"}
                  hoverExpression="nervous"
                  activeExpression="surprised"
                  faceProps={{ hair: "spiky", accessory: "bandaid" }}
                  onClick={() => setDeleteConfirm((v) => !v)}
                >
                  {deleteConfirm ? "Confirm Removal" : "Remove Project"}
                </FaceButton>
                <span className="text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                  {deleteConfirm ? "Click again to reset" : "Nervous on hover"}
                </span>
              </div>
            </div>

            {/* Recipe 3: Reactive Validation Input */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E4E6EB] bg-white p-6 dark:border-[#252A34] dark:bg-[#15181E]">
              <div>
                <p className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                  Validation-Aware Input
                </p>
                <p className="mt-1 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                  Type 6+ characters for happy, or type &ldquo;error&rdquo; to trigger nervous.
                </p>
              </div>
              <div className="mt-6">
                <FaceAttach
                  placement="right"
                  forceExpression={smartExpression}
                  faceProps={{
                    hair: "curly",
                    accessory: "round-glasses",
                    size: 38,
                    lookAtCursor: true,
                  }}
                  className="w-full"
                >
                  <input
                    type="text"
                    value={smartQuery}
                    onChange={(e) => setSmartQuery(e.target.value)}
                    placeholder='Try "faces-ui" or "error"...'
                    aria-label="Validation-aware input demo"
                    className="h-10 w-full rounded-lg border border-[#D8DCE3] bg-white px-3.5 text-sm text-[#111315] placeholder:text-[#8E95A2] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#2C323F] dark:bg-[#0D0F12] dark:text-[#F4F5F7]"
                  />
                </FaceAttach>
              </div>
            </div>

            {/* Recipe 4: Sleeping Disabled State */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E4E6EB] bg-white p-6 dark:border-[#252A34] dark:bg-[#15181E]">
              <div>
                <p className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
                  Disabled Sleep / Wake State
                </p>
                <p className="mt-1 text-xs text-[#5C626D] dark:text-[#9AA1AD]">
                  Automatically switches to sleeping while disabled and wakes when enabled.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <FaceButton
                  variant="outline"
                  disabled={maintenanceLocked}
                  expression="happy"
                  hoverExpression="wink"
                  activeExpression="excited"
                  faceProps={{ hair: "bob", accessory: "earrings" }}
                  onClick={() => {}}
                >
                  Sync Workspace
                </FaceButton>
                <button
                  type="button"
                  onClick={() => setMaintenanceLocked((v) => !v)}
                  className="rounded-lg border border-[#D8DCE3] bg-[#F6F7F9] px-3 py-1.5 text-xs font-medium text-[#111315] transition-colors hover:bg-[#EAECEF] whitespace-nowrap shrink-0 dark:border-[#2C323F] dark:bg-[#1C212A] dark:text-[#F4F5F7] dark:hover:bg-[#252C38] cursor-pointer"
                >
                  {maintenanceLocked ? "Enable Button" : "Disable Button"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
