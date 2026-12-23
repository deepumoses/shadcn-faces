import registry from "@/registry";

export interface Component {
  name: string;
  type: string;
  title: string;
  description?: string;
  categories?: string[];
  files?: { path: string; type: string; target?: string }[];
}

export function getRegistryItems(): Component[] {
  return registry.items as Component[];
}

export function getRegistryItem(name: string): Component | undefined {
  return getRegistryItems().find((item) => item.name === name);
}

export function getVariations(): Component[] {
  return getRegistryItems().filter(
    (item) => item.type === "registry:component" && item.name !== "faces-kit",
  );
}

export function getComponents(): Component[] {
  return getRegistryItems()
    .filter((item) => item.type === "registry:component")
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getUIPrimitives(): Component[] {
  return getRegistryItems()
    .filter((item) => item.type === "registry:ui")
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getHooksAndLibs(): Component[] {
  return getRegistryItems()
    .filter((item) => item.type === "registry:hook" || item.type === "registry:lib")
    .sort((a, b) => a.title.localeCompare(b.title));
}
