import registry from "@/registry";

export interface Component {
  name: string;
  type: string;
  title: string;
  description?: string;
  files?: { path: string; type: string; target?: string }[];
}

export function getRegistryItems(): Component[] {
  return registry.items.filter(
    (item) => item.type !== "registry:style" && item.type !== "registry:theme",
  ) as Component[];
}

export function getRegistryItem(name: string): Component | undefined {
  return getRegistryItems().find((item) => item.name === name);
}

export function getBlocks() {
  return getRegistryItems()
    .filter((item) => item.type === "registry:block")
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getComponents() {
  return getRegistryItems()
    .filter((item) => item.type === "registry:component")
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getUIPrimitives() {
  return getRegistryItems()
    .filter((item) => item.type === "registry:ui")
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getHooksAndLibs() {
  return getRegistryItems()
    .filter((item) => item.type === "registry:hook" || item.type === "registry:lib")
    .sort((a, b) => a.title.localeCompare(b.title));
}
