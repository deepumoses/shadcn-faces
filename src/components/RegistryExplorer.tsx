import * as React from "react";
import { Download, FileCode2, FileJson, Terminal } from "lucide-react";
import {
  REGISTRY_FILES,
  REGISTRY_ITEMS_META,
  downloadTextFile,
  formatInstallCommand,
  type PackageManager,
  type RegistryFileEntry,
} from "@/src/lib/registry-files";
import { CopyButton } from "./CopyButton";
import { cn } from "@/lib/utils";

export function RegistryExplorer() {
  const [pm, setPm] = React.useState<PackageManager>("npm");
  const [baseUrl, setBaseUrl] = React.useState("https://shadcn-faces.vercel.app/r");
  const [selectedItem, setSelectedItem] = React.useState("faces-kit");
  const [fileCategory, setFileCategory] = React.useState<"manifest" | "source" | "compiled">(
    "manifest"
  );
  const [activeFileId, setActiveFileId] = React.useState<string>("registry.json");

  const visibleFiles = React.useMemo(
    () => REGISTRY_FILES.filter((f) => f.category === fileCategory),
    [fileCategory]
  );

  const activeFile: RegistryFileEntry =
    REGISTRY_FILES.find((f) => f.id === activeFileId) ?? REGISTRY_FILES[0];

  const handleCategoryChange = (cat: "manifest" | "source" | "compiled") => {
    setFileCategory(cat);
    const first = REGISTRY_FILES.find((f) => f.category === cat);
    if (first) setActiveFileId(first.id);
  };

  const installCommand = formatInstallCommand(pm, baseUrl, selectedItem);

  const handleDownloadActiveFile = () => {
    const mime =
      activeFile.language === "json" ? "application/json" : "text/typescript";
    downloadTextFile(activeFile.filename, activeFile.content, mime);
  };

  const handleDownloadFullBundle = () => {
    const kit = REGISTRY_FILES.find((f) => f.id === "public-faces-kit");
    if (kit) {
      downloadTextFile("faces-kit.json", kit.content, "application/json");
    }
  };

  const lineCount = React.useMemo(
    () => activeFile.content.split("\n").length,
    [activeFile.content]
  );

  return (
    <section
      id="registry"
      className="scroll-mt-20 border-t border-[#E4E6EB] bg-[#F6F7F9]/60 py-16 dark:border-[#252A34] dark:bg-[#11141A]/60"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header Row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#5C626D] dark:text-[#9AA1AD]">
              04. shadcn/ui Registry Files &amp; Build Setup
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#111315] sm:text-3xl dark:text-[#F4F5F7]">
              Complete registry manifest, components, and compiled endpoints
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C626D] dark:text-[#9AA1AD]">
              Every file follows the official{" "}
              <code className="font-mono text-xs text-[#111315] dark:text-[#F4F5F7]">
                ui.shadcn.com/schema/registry.json
              </code>{" "}
              specification for Next.js App Router projects. Copy or download individual files, compile with{" "}
              <code className="font-mono text-xs text-[#111315] dark:text-[#F4F5F7]">
                npx shadcn build
              </code>
              , and deploy <code className="font-mono text-xs">public/r/</code> to any static host.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadFullBundle}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#111315] px-4 text-xs font-medium text-white transition-colors hover:bg-[#23272D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:bg-[#F4F5F7] dark:text-[#111315] dark:hover:bg-[#E2E5EB] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download faces-kit.json</span>
          </button>
        </div>

        {/* Interactive CLI Command Builder */}
        <div className="mt-8 rounded-xl border border-[#E4E6EB] bg-white p-5 dark:border-[#252A34] dark:bg-[#15181E]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-lg border border-[#E4E6EB] bg-[#F6F7F9] p-1 dark:border-[#252A34] dark:bg-[#0D0F12]">
                {(["npm", "pnpm", "bun"] as PackageManager[]).map((manager) => (
                  <button
                    key={manager}
                    type="button"
                    onClick={() => setPm(manager)}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                      pm === manager
                        ? "bg-white text-[#111315] shadow-xs dark:bg-[#232833] dark:text-[#F4F5F7]"
                        : "text-[#5C626D] hover:text-[#111315] dark:text-[#9AA1AD]"
                    )}
                  >
                    {manager}
                  </button>
                ))}
              </div>

              <select
                aria-label="Select registry item"
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="h-9 rounded-lg border border-[#D8DCE3] bg-white px-3 font-mono text-xs text-[#111315] focus:border-[#2563EB] focus:outline-none dark:border-[#2C323F] dark:bg-[#0D0F12] dark:text-[#F4F5F7]"
              >
                {REGISTRY_ITEMS_META.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="registry-host-url"
                className="text-xs font-medium text-[#5C626D] whitespace-nowrap dark:text-[#9AA1AD]"
              >
                Registry URL
              </label>
              <input
                id="registry-host-url"
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="h-9 w-64 rounded-lg border border-[#D8DCE3] bg-white px-3 font-mono text-xs text-[#111315] focus:border-[#2563EB] focus:outline-none dark:border-[#2C323F] dark:bg-[#0D0F12] dark:text-[#F4F5F7]"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-[#E4E6EB] bg-[#F6F7F9] px-4 py-3 dark:border-[#252A34] dark:bg-[#0D0F12]">
            <div className="flex items-center gap-2.5 overflow-x-auto">
              <Terminal
                className="h-4 w-4 shrink-0 text-[#5C626D] dark:text-[#9AA1AD]"
                aria-hidden="true"
              />
              <code className="whitespace-nowrap font-mono text-xs text-[#111315] dark:text-[#F4F5F7]">
                {installCommand}
              </code>
            </div>
            <CopyButton value={installCommand} label="Copy Command" />
          </div>
        </div>

        {/* Registry Items & Dependency Matrix */}
        <div className="mt-8 overflow-hidden rounded-xl border border-[#E4E6EB] bg-white dark:border-[#252A34] dark:bg-[#15181E]">
          <div className="border-b border-[#E4E6EB] px-5 py-3.5 dark:border-[#252A34]">
            <h3 className="text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
              Registry Items &amp; Dependencies
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E4E6EB] bg-[#F6F7F9] text-[#5C626D] dark:border-[#252A34] dark:bg-[#11141A] dark:text-[#9AA1AD]">
                  <th className="px-5 py-2.5 font-medium">Item</th>
                  <th className="px-4 py-2.5 font-medium">Type</th>
                  <th className="px-4 py-2.5 font-medium">Next.js Target Path</th>
                  <th className="px-4 py-2.5 font-medium">npm Dependencies</th>
                  <th className="px-4 py-2.5 font-medium">Registry Dependencies</th>
                  <th className="px-5 py-2.5 text-right font-medium">CLI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E6EB] dark:divide-[#252A34]">
                {REGISTRY_ITEMS_META.map((item) => (
                  <tr
                    key={item.name}
                    className="transition-colors hover:bg-[#F6F7F9]/70 dark:hover:bg-[#1A1E27]"
                  >
                    <td className="px-5 py-3 align-top">
                      <div className="font-mono font-medium text-[#111315] dark:text-[#F4F5F7]">
                        {item.name}
                      </div>
                      <div className="mt-0.5 text-[#5C626D] dark:text-[#9AA1AD]">
                        {item.summary}
                      </div>
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-[#5C626D] whitespace-nowrap dark:text-[#9AA1AD]">
                      {item.type}
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-[#111315] whitespace-nowrap dark:text-[#E6E8EE]">
                      {item.target}
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-[#5C626D] dark:text-[#9AA1AD]">
                      {item.npmDeps.length > 0 ? item.npmDeps.join(", ") : "None"}
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-[#5C626D] dark:text-[#9AA1AD]">
                      {item.registryDeps.length > 0
                        ? item.registryDeps.join(", ")
                        : "None"}
                    </td>
                    <td className="px-5 py-3 text-right align-top">
                      <CopyButton
                        value={formatInstallCommand(pm, baseUrl, item.name)}
                        label="Copy"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* File Inspector */}
        <div className="mt-8 overflow-hidden rounded-xl border border-[#E4E6EB] bg-white dark:border-[#252A34] dark:bg-[#15181E]">
          {/* Category Tabs */}
          <div className="flex flex-col gap-3 border-b border-[#E4E6EB] bg-[#F6F7F9] px-5 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-[#252A34] dark:bg-[#11141A]">
            <div className="flex items-center gap-1 rounded-lg border border-[#E4E6EB] bg-white p-1 dark:border-[#252A34] dark:bg-[#0D0F12]">
              {(
                [
                  { id: "manifest", label: "Manifest & Build" },
                  { id: "source", label: "Component Source" },
                  { id: "compiled", label: "Compiled public/r/" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategoryChange(tab.id)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer",
                    fileCategory === tab.id
                      ? "bg-[#111315] text-white dark:bg-[#F4F5F7] dark:text-[#111315]"
                      : "text-[#5C626D] hover:text-[#111315] dark:text-[#9AA1AD] dark:hover:text-[#F4F5F7]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tabular-nums text-[#5C626D] dark:text-[#9AA1AD]">
                {activeFile.path} · {lineCount} lines
              </span>
              <CopyButton value={activeFile.content} label="Copy File" />
              <button
                type="button"
                onClick={handleDownloadActiveFile}
                className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#D8DCE3] bg-white px-2.5 text-xs font-medium text-[#111315] transition-colors hover:bg-[#F6F7F9] dark:border-[#2C323F] dark:bg-[#15181E] dark:text-[#F4F5F7] dark:hover:bg-[#1D222B] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* File Tree Sidebar */}
            <div className="border-b border-[#E4E6EB] p-3 lg:col-span-3 lg:border-b-0 lg:border-r dark:border-[#252A34]">
              <div className="flex flex-row gap-1 overflow-x-auto lg:flex-col">
                {visibleFiles.map((file) => {
                  const isActive = file.id === activeFile.id;
                  const Icon = file.language === "json" ? FileJson : FileCode2;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setActiveFileId(file.id)}
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                        isActive
                          ? "bg-[#EFF6FF] font-medium text-[#1D4ED8] dark:bg-[#17233B] dark:text-[#93C5FD]"
                          : "text-[#3B4049] hover:bg-[#F6F7F9] dark:text-[#C4C9D4] dark:hover:bg-[#1B1F27]"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                      <span className="truncate font-mono">{file.filename}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 hidden border-t border-[#E4E6EB] pt-3 lg:block dark:border-[#252A34]">
                <p className="text-xs leading-relaxed text-[#5C626D] dark:text-[#9AA1AD]">
                  {activeFile.description}
                </p>
                {activeFile.target && (
                  <p className="mt-2 font-mono text-[11px] text-[#5C626D] dark:text-[#9AA1AD]">
                    Target: {activeFile.target}
                  </p>
                )}
              </div>
            </div>

            {/* Code Viewport */}
            <div className="lg:col-span-9">
              <pre className="max-h-[460px] overflow-auto bg-[#FAFBFC] p-5 font-mono text-xs leading-relaxed text-[#111315] dark:bg-[#0D0F12] dark:text-[#E6E8EE]">
                <code>{activeFile.content}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* 3-Step Self-Hosting & CLI Build Checklist */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-[#E4E6EB] bg-white p-5 dark:border-[#252A34] dark:bg-[#15181E]">
            <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">01</p>
            <h3 className="mt-2 text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
              Add registry.json &amp; source files
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C626D] dark:text-[#9AA1AD]">
              Place <code className="font-mono">registry.json</code> at your Next.js or repository root along with the files in <code className="font-mono">registry/faces/</code>.
            </p>
          </div>

          <div className="rounded-xl border border-[#E4E6EB] bg-white p-5 dark:border-[#252A34] dark:bg-[#15181E]">
            <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">02</p>
            <h3 className="mt-2 text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
              Compile static JSON endpoints
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C626D] dark:text-[#9AA1AD]">
              Run <code className="font-mono">npx shadcn build</code> or{" "}
              <code className="font-mono">node scripts/build-registry.mjs</code> to emit static <code className="font-mono">public/r/*.json</code> files.
            </p>
          </div>

          <div className="rounded-xl border border-[#E4E6EB] bg-white p-5 dark:border-[#252A34] dark:bg-[#15181E]">
            <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">03</p>
            <h3 className="mt-2 text-sm font-semibold text-[#111315] dark:text-[#F4F5F7]">
              Deploy &amp; install via shadcn CLI
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C626D] dark:text-[#9AA1AD]">
              Host on Vercel, Netlify, or GitHub Pages. Consumers install any component with{" "}
              <code className="font-mono">npx shadcn add https://.../r/faces-kit.json</code>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
