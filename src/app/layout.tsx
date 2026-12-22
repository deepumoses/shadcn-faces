import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Faces — Expressive shadcn/ui Registry",
  description:
    "A configurable shadcn/ui component registry of expressive illustrated faces that attach to buttons, inputs, and any UI element.",
  icons: [{ rel: "icon", url: "/favicon.svg", type: "image/svg+xml" }],
};

const GeistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const GeistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const BricolageDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        GeistSans.variable,
        GeistMono.variable,
        BricolageDisplay.variable,
        "bg-background text-foreground",
      )}
    >
      <body className="flex min-h-screen grow font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
