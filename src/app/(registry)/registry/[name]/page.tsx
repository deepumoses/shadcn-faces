import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ComponentCard } from "@/components/registry/component-card";
import { Button } from "@/components/ui/button";
import { getRegistryItem, getRegistryItems } from "@/lib/registry";

const DEFAULT_PROMPT =
  "These are existing Faces shadcn/ui registry components and tokens. Use them alongside base components to build expressive interactive interfaces.";

export async function generateStaticParams() {
  return getRegistryItems().map(({ name }) => ({ name }));
}

export default async function RegistryItemPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const component = getRegistryItem(name);

  if (!component) {
    notFound();
  }

  return (
    <div className="container max-w-5xl p-5 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="mr-2 size-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="font-display font-bold text-3xl tracking-tight">
            {component.title}
          </h1>
        </div>
      </div>

      <ComponentCard
        component={component}
        baseUrl={
          process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "shadcn-faces.vercel.app"
        }
        prompt={DEFAULT_PROMPT}
      />
    </div>
  );
}
