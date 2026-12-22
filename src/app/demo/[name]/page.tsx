import { notFound } from "next/navigation";

import { demos } from "@/app/demo/[name]/index";
import { Renderer } from "@/app/demo/[name]/renderer";
import { getRegistryItem } from "@/lib/registry";

export async function generateStaticParams() {
  return Object.keys(demos).map((name) => ({ name }));
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  const component = getRegistryItem(name);
  const demo = demos[name];

  if (!component || !demo) {
    notFound();
  }

  return (
    <div className="flex min-h-screen w-full flex-col gap-4 bg-card">
      {Object.entries(demo.components).map(([key, node]) => (
        <div className="relative w-full" key={key}>
          <Renderer>{node}</Renderer>
        </div>
      ))}
    </div>
  );
}
