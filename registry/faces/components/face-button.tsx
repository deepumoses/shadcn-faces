"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { NotionFace, type NotionFaceProps } from "./notion-face";
import type { FaceExpression } from "../lib/face-types";

const faceButtonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-55 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#111315] text-white hover:bg-[#23272D] dark:bg-[#F4F5F7] dark:text-[#111315] dark:hover:bg-[#E2E5EB]",
        secondary:
          "bg-[#F1F3F6] text-[#111315] hover:bg-[#E4E7EE] dark:bg-[#1C212A] dark:text-[#F4F5F7] dark:hover:bg-[#252B36]",
        outline:
          "border border-[#D8DCE3] bg-white text-[#111315] hover:bg-[#F6F7F9] dark:border-[#2C323F] dark:bg-[#11141A] dark:text-[#F4F5F7] dark:hover:bg-[#191D26]",
        destructive:
          "bg-[#DC2626] text-white hover:bg-[#B91C1C] dark:bg-[#DC2626] dark:hover:bg-[#EF4444]",
        ghost:
          "bg-transparent text-[#111315] hover:bg-[#F1F3F6] dark:text-[#F4F5F7] dark:hover:bg-[#1B1F27]",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        default: "h-10 px-4 py-2 text-sm",
        lg: "h-11 px-5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface FaceButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof faceButtonVariants> {
  /** Idle face expression */
  expression?: FaceExpression;
  /** Expression on hover */
  hoverExpression?: FaceExpression;
  /** Expression while pressed */
  activeExpression?: FaceExpression;
  /** Placement of the Notion face inside or above the button */
  facePlacement?: "left" | "right" | "peek-top";
  /** Face size in pixels (defaults to button size) */
  faceSize?: number;
  /** Additional NotionFace customization props */
  faceProps?: Omit<NotionFaceProps, "expression" | "size">;
}

/**
 * Drop-in shadcn/ui button with an integrated, expression-reactive NotionFace.
 */
export const FaceButton = React.forwardRef<HTMLButtonElement, FaceButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      expression = "neutral",
      hoverExpression = "happy",
      activeExpression = "celebrate",
      facePlacement = "left",
      faceSize,
      faceProps,
      disabled,
      children,
      onMouseEnter,
      onMouseLeave,
      onMouseDown,
      onMouseUp,
      ...props
    },
    ref
  ) => {
    const [hovered, setHovered] = React.useState(false);
    const [pressed, setPressed] = React.useState(false);

    const activeExpr: FaceExpression = disabled
      ? "sleeping"
      : pressed
        ? activeExpression
        : hovered
          ? hoverExpression
          : expression;

    const computedSize =
      faceSize ?? (facePlacement === "peek-top" ? 34 : size === "sm" ? 22 : size === "lg" ? 28 : 24);

    // Keep crisp paper sticker contrast on filled dark/destructive buttons
    const resolvedSurface =
      faceProps?.surface ??
      (facePlacement === "peek-top"
        ? "auto"
        : variant === "default" || variant === "destructive"
          ? "paper"
          : "auto");

    const faceElement = (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
          facePlacement === "peek-top"
            ? cn(
                "pointer-events-none absolute left-1/2 -top-6 -translate-x-1/2",
                hovered && !disabled && "-translate-y-1.5 scale-105",
                pressed && !disabled && "-translate-y-2.5 scale-110"
              )
            : cn(
                hovered && !disabled && "scale-110 -rotate-3",
                pressed && !disabled && "scale-95"
              )
        )}
      >
        <NotionFace
          size={computedSize}
          collar={false}
          frame={facePlacement === "peek-top" ? "none" : "circle"}
          surface={resolvedSurface}
          label=""
          {...faceProps}
          expression={activeExpr}
        />
      </span>
    );

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          faceButtonVariants({ variant, size }),
          facePlacement === "peek-top" && "mt-5",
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
        {...props}
      >
        {facePlacement === "peek-top" && faceElement}
        {facePlacement === "left" && faceElement}
        <span>{children}</span>
        {facePlacement === "right" && faceElement}
      </button>
    );
  }
);

FaceButton.displayName = "FaceButton";
