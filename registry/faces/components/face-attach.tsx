"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { NotionFace, type NotionFaceProps } from "./notion-face";
import type { FaceExpression, FacePlacement } from "../lib/face-types";

export interface FaceAttachProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Idle facial expression */
  expression?: FaceExpression;
  /** Expression while pointer hovers over the wrapped element */
  hoverExpression?: FaceExpression;
  /** Expression while pointer presses the wrapped element */
  activeExpression?: FaceExpression;
  /** Expression while element or descendant input has focus */
  focusExpression?: FaceExpression;
  /** Expression when disabled is true */
  disabledExpression?: FaceExpression;
  /** Whether the attached element is disabled */
  disabled?: boolean;
  /** Where to place the face relative to the wrapped element */
  placement?: FacePlacement;
  /** Additional NotionFace customization props (hair, accessory, tone, size, etc.) */
  faceProps?: Omit<NotionFaceProps, "expression">;
  /** Override expression externally (e.g., validation error or success state) */
  forceExpression?: FaceExpression;
  /** Wrapped element (button, input, card, badge, link, etc.) */
  children: React.ReactNode;
}

/**
 * Composable wrapper that attaches a reactive NotionFace next to or peeking over
 * any UI element, automatically transitioning expressions on hover, press, and focus.
 */
export const FaceAttach = React.forwardRef<HTMLDivElement, FaceAttachProps>(
  (
    {
      expression = "neutral",
      hoverExpression = "happy",
      activeExpression = "excited",
      focusExpression,
      disabledExpression = "sleeping",
      disabled = false,
      placement = "left",
      faceProps,
      forceExpression,
      className,
      children,
      onMouseEnter,
      onMouseLeave,
      onMouseDown,
      onMouseUp,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const [hovered, setHovered] = React.useState(false);
    const [pressed, setPressed] = React.useState(false);
    const [focused, setFocused] = React.useState(false);

    const resolvedExpression: FaceExpression = React.useMemo(() => {
      if (forceExpression) return forceExpression;
      if (disabled) return disabledExpression;
      if (pressed && activeExpression) return activeExpression;
      if (focused && focusExpression) return focusExpression;
      if (hovered && hoverExpression) return hoverExpression;
      return expression;
    }, [
      forceExpression,
      disabled,
      disabledExpression,
      pressed,
      activeExpression,
      focused,
      focusExpression,
      hovered,
      hoverExpression,
      expression,
    ]);

    const isFloating =
      placement === "peek-top" ||
      placement === "peek-right" ||
      placement === "bottom-right";

    const faceNode = (
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none inline-flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
          placement === "peek-top" && [
            "absolute left-1/2 -top-6 -translate-x-1/2 z-10",
            hovered && !disabled && "-translate-y-1.5 scale-105",
            pressed && !disabled && "-translate-y-2.5 scale-110",
          ],
          placement === "peek-right" && [
            "absolute -right-5 top-1/2 -translate-y-1/2 z-10",
            hovered && !disabled && "translate-x-1 rotate-6",
            pressed && !disabled && "translate-x-1.5 scale-105",
          ],
          placement === "bottom-right" && [
            "absolute -bottom-3 -right-3 z-10",
            hovered && !disabled && "scale-110 -rotate-3",
            pressed && !disabled && "scale-95",
          ],
          !isFloating && [
            hovered && !disabled && "scale-105",
            pressed && !disabled && "scale-95",
          ]
        )}
      >
        <NotionFace
          size={isFloating ? 38 : 34}
          collar={placement !== "peek-top"}
          label=""
          {...faceProps}
          expression={resolvedExpression}
        />
      </span>
    );

    return (
      <div
        ref={ref}
        data-face-state={resolvedExpression}
        data-face-placement={placement}
        className={cn(
          "relative inline-flex items-center",
          placement === "left" && "flex-row gap-2.5",
          placement === "right" && "flex-row-reverse gap-2.5",
          placement === "top" && "flex-col gap-1.5",
          placement === "peek-top" && "mt-5",
          placement === "peek-right" && "mr-4",
          className
        )}
        onMouseEnter={(e) => {
          setHovered(true);
          onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          setHovered(false);
          setPressed(false);
          onMouseLeave?.(e);
        }}
        onMouseDown={(e) => {
          setPressed(true);
          onMouseDown?.(e);
        }}
        onMouseUp={(e) => {
          setPressed(false);
          onMouseUp?.(e);
        }}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocused(false);
          }
          onBlur?.(e);
        }}
        {...props}
      >
        {faceNode}
        {children}
      </div>
    );
  }
);

FaceAttach.displayName = "FaceAttach";
