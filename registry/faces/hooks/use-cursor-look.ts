"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export interface LookOffset {
  x: number;
  y: number;
}

/**
 * Tracks pointer position relative to a target element and returns a clamped
 * normalized offset in [-maxOffset, maxOffset] for subtle Notion-style eye tracking.
 * Respects prefers-reduced-motion automatically.
 */
export function useCursorLook(
  ref: RefObject<Element | null>,
  enabled: boolean = false,
  maxOffset: number = 2.4
): LookOffset {
  const [offset, setOffset] = useState<LookOffset>({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      setOffset({ x: 0, y: 0 });
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setOffset({ x: 0, y: 0 });
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = event.clientX - cx;
        const dy = event.clientY - cy;
        const distance = Math.hypot(dx, dy);
        if (distance < 4) {
          setOffset({ x: 0, y: 0 });
          return;
        }
        const scale = Math.min(1, distance / 240);
        setOffset({
          x: Number(((dx / distance) * maxOffset * scale).toFixed(2)),
          y: Number(((dy / distance) * maxOffset * scale).toFixed(2)),
        });
      });
    };

    const handlePointerLeave = () => {
      setOffset({ x: 0, y: 0 });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [ref, enabled, maxOffset]);

  return offset;
}

/**
 * Triggers a natural, non-uniform blinking cycle every 3.5–6.2 seconds.
 * Respects prefers-reduced-motion automatically.
 */
export function useNaturalBlink(enabled: boolean = true): boolean {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      setIsBlinking(false);
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setIsBlinking(false);
      return;
    }

    let blinkTimer: number;
    let openTimer: number;

    const scheduleNext = () => {
      const delay = 3200 + Math.random() * 3200;
      blinkTimer = window.setTimeout(() => {
        setIsBlinking(true);
        openTimer = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleNext();
        }, 135);
      }, delay);
    };

    scheduleNext();

    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(openTimer);
    };
  }, [enabled]);

  return isBlinking;
}
