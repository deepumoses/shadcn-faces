"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { FaceAttach } from "@/components/ui/face-attach";
import type { FaceExpression } from "@/lib/face-types";

export function FaceSearchBar() {
  const [query, setQuery] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const forced: FaceExpression | undefined = submitted ? "celebrate" : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 1200);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm">
      <FaceAttach
        placement="left"
        expression="neutral"
        hoverExpression="happy"
        focusExpression="thinking"
        forceExpression={forced}
        faceProps={{
          hair: "classic",
          accessory: "square-glasses",
          size: 38,
          lookAtCursor: true,
        }}
        className="w-full"
      >
        <div className="relative flex w-full items-center">
          <Search
            className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSubmitted(false);
            }}
            placeholder="Search components..."
            aria-label="Search components"
            className="h-10 w-full rounded-lg border border-input bg-background pr-3.5 pl-9 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
      </FaceAttach>
    </form>
  );
}
