"use client";

import { type ReactNode, useEffect } from "react";

export function Renderer({ children }: { children: ReactNode }) {
  useEffect(() => {
    const setTheme = (theme: string | null) => {
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    };

    setTheme(localStorage.getItem("theme"));

    function onStorage(e: StorageEvent) {
      if (e.key === "theme") {
        setTheme(e.newValue);
      }
    }

    function onMessage(e: MessageEvent) {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === "theme") {
        setTheme(e.data.theme);
      }
    }

    window.addEventListener("storage", onStorage);
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return children;
}
