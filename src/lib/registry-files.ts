import registryJsonRaw from "@/registry.json?raw";
import componentsJsonRaw from "@/components.json?raw";
import buildScriptRaw from "@/scripts/build-registry.mjs?raw";
import faceTypesRaw from "@/registry/faces/lib/face-types.ts?raw";
import cursorHookRaw from "@/registry/faces/hooks/use-cursor-look.ts?raw";
import notionFaceRaw from "@/registry/faces/components/notion-face.tsx?raw";
import faceAttachRaw from "@/registry/faces/components/face-attach.tsx?raw";
import faceButtonRaw from "@/registry/faces/components/face-button.tsx?raw";
import compiledNotionFaceRaw from "@/public/r/notion-face.json?raw";
import compiledFaceAttachRaw from "@/public/r/face-attach.json?raw";
import compiledFaceButtonRaw from "@/public/r/face-button.json?raw";
import compiledFacesKitRaw from "@/public/r/faces-kit.json?raw";

export interface RegistryFileEntry {
  id: string;
  filename: string;
  path: string;
  category: "manifest" | "source" | "compiled";
  language: "json" | "tsx" | "ts" | "js";
  target?: string;
  description: string;
  content: string;
}

export const REGISTRY_FILES: RegistryFileEntry[] = [
  {
    id: "registry.json",
    filename: "registry.json",
    path: "registry.json",
    category: "manifest",
    language: "json",
    description: "Official shadcn/ui registry manifest conforming to ui.shadcn.com/schema/registry.json.",
    content: registryJsonRaw,
  },
  {
    id: "components.json",
    filename: "components.json",
    path: "components.json",
    category: "manifest",
    language: "json",
    description: "shadcn/ui CLI configuration targeting Next.js App Router aliases and Tailwind CSS v4.",
    content: componentsJsonRaw,
  },
  {
    id: "build-registry.mjs",
    filename: "build-registry.mjs",
    path: "scripts/build-registry.mjs",
    category: "manifest",
    language: "js",
    description: "Zero-dependency Node.js compiler that outputs static public/r/*.json endpoints.",
    content: buildScriptRaw,
  },
  {
    id: "notion-face.tsx",
    filename: "notion-face.tsx",
    path: "registry/faces/components/notion-face.tsx",
    target: "components/ui/notion-face.tsx",
    category: "source",
    language: "tsx",
    description: "Core monochrome SVG Notion-style face with 12 expressions, 9 hairstyles, 8 accessories, and eye tracking.",
    content: notionFaceRaw,
  },
  {
    id: "face-attach.tsx",
    filename: "face-attach.tsx",
    path: "registry/faces/components/face-attach.tsx",
    target: "components/ui/face-attach.tsx",
    category: "source",
    language: "tsx",
    description: "Composable wrapper placing a reactive NotionFace next to or peeking over any button, input, or element.",
    content: faceAttachRaw,
  },
  {
    id: "face-button.tsx",
    filename: "face-button.tsx",
    path: "registry/faces/components/face-button.tsx",
    target: "components/ui/face-button.tsx",
    category: "source",
    language: "tsx",
    description: "Drop-in shadcn/ui Button built with CVA and an integrated state-reactive NotionFace.",
    content: faceButtonRaw,
  },
  {
    id: "use-cursor-look.ts",
    filename: "use-cursor-look.ts",
    path: "registry/faces/hooks/use-cursor-look.ts",
    target: "hooks/use-cursor-look.ts",
    category: "source",
    language: "ts",
    description: "Accessible pointer-tracking pupil hook and natural blinking timer respecting reduced motion.",
    content: cursorHookRaw,
  },
  {
    id: "face-types.ts",
    filename: "face-types.ts",
    path: "registry/faces/lib/face-types.ts",
    target: "lib/face-types.ts",
    category: "source",
    language: "ts",
    description: "Shared TypeScript types, expression catalog, ink tone tokens, and character presets.",
    content: faceTypesRaw,
  },
  {
    id: "public-faces-kit",
    filename: "faces-kit.json",
    path: "public/r/faces-kit.json",
    category: "compiled",
    language: "json",
    description: "Compiled registry-item JSON endpoint containing all 5 files ready for npx shadcn add.",
    content: compiledFacesKitRaw,
  },
  {
    id: "public-notion-face",
    filename: "notion-face.json",
    path: "public/r/notion-face.json",
    category: "compiled",
    language: "json",
    description: "Compiled static endpoint for installing only NotionFace.",
    content: compiledNotionFaceRaw,
  },
  {
    id: "public-face-attach",
    filename: "face-attach.json",
    path: "public/r/face-attach.json",
    category: "compiled",
    language: "json",
    description: "Compiled static endpoint for installing FaceAttach.",
    content: compiledFaceAttachRaw,
  },
  {
    id: "public-face-button",
    filename: "face-button.json",
    path: "public/r/face-button.json",
    category: "compiled",
    language: "json",
    description: "Compiled static endpoint for installing FaceButton.",
    content: compiledFaceButtonRaw,
  },
];

export interface RegistryItemMeta {
  name: string;
  title: string;
  type: string;
  target: string;
  npmDeps: string[];
  registryDeps: string[];
  summary: string;
}

export const REGISTRY_ITEMS_META: RegistryItemMeta[] = [
  {
    name: "faces-kit",
    title: "Faces Complete Kit",
    type: "registry:component",
    target: "components/ui/* + hooks/* + lib/*",
    npmDeps: ["class-variance-authority", "clsx", "tailwind-merge"],
    registryDeps: ["notion-face", "face-attach", "face-button", "use-cursor-look", "face-types"],
    summary: "All components, hooks, and TypeScript presets in one command.",
  },
  {
    name: "notion-face",
    title: "NotionFace",
    type: "registry:ui",
    target: "components/ui/notion-face.tsx",
    npmDeps: ["clsx", "tailwind-merge"],
    registryDeps: ["face-types", "use-cursor-look"],
    summary: "Configurable monochrome SVG Notion face component.",
  },
  {
    name: "face-attach",
    title: "FaceAttach",
    type: "registry:ui",
    target: "components/ui/face-attach.tsx",
    npmDeps: ["clsx", "tailwind-merge"],
    registryDeps: ["notion-face", "face-types"],
    summary: "Place an expression-reactive face next to or peeking over any element.",
  },
  {
    name: "face-button",
    title: "FaceButton",
    type: "registry:ui",
    target: "components/ui/face-button.tsx",
    npmDeps: ["class-variance-authority", "clsx", "tailwind-merge"],
    registryDeps: ["notion-face", "face-types"],
    summary: "CVA-styled shadcn button with built-in face placement and state triggers.",
  },
  {
    name: "use-cursor-look",
    title: "useCursorLook",
    type: "registry:hook",
    target: "hooks/use-cursor-look.ts",
    npmDeps: [],
    registryDeps: [],
    summary: "Pointer eye-tracking and natural randomized blink hooks.",
  },
  {
    name: "face-types",
    title: "Face Types & Presets",
    type: "registry:lib",
    target: "lib/face-types.ts",
    npmDeps: [],
    registryDeps: [],
    summary: "Types, expression tokens, ink palettes, and curated personas.",
  },
];

export type PackageManager = "npm" | "pnpm" | "bun";

export function formatInstallCommand(
  pm: PackageManager,
  baseUrl: string,
  itemName: string
): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const endpoint = `${cleanBase}/${itemName}.json`;
  if (pm === "pnpm") return `pnpm dlx shadcn@latest add ${endpoint}`;
  if (pm === "bun") return `bunx --bun shadcn@latest add ${endpoint}`;
  return `npx shadcn@latest add ${endpoint}`;
}

export function downloadTextFile(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
