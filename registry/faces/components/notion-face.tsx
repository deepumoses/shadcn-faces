"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  FACE_SIZE_MAP,
  FACE_TONES,
  type FaceAccessory,
  type FaceExpression,
  type FaceFacialHair,
  type FaceFrame,
  type FaceHairStyle,
  type FaceSizePreset,
  type FaceTone,
} from "../lib/face-types";
import { useCursorLook, useNaturalBlink } from "../hooks/use-cursor-look";

export interface NotionFaceProps extends React.SVGAttributes<SVGSVGElement> {
  /** Facial expression preset */
  expression?: FaceExpression;
  /** Hair style silhouette */
  hair?: FaceHairStyle;
  /** Optional eyewear or cheek accessory */
  accessory?: FaceAccessory;
  /** Optional facial hair */
  facialHair?: FaceFacialHair;
  /** Ink palette tone */
  tone?: FaceTone;
  /** Optional container frame */
  frame?: FaceFrame;
  /** Size preset or explicit pixel value */
  size?: FaceSizePreset | number;
  /** Show classic Notion crewneck collar and shoulders */
  collar?: boolean;
  /** Track pointer subtly with pupils */
  lookAtCursor?: boolean;
  /** Natural randomized blinking */
  blink?: boolean;
  /** Mirror face horizontally */
  flip?: boolean;
  /** Surface rendering mode: "auto" adapts to dark mode, "paper" keeps white paper fill (ideal on dark buttons), "inverted" renders chalk ink on dark fill */
  surface?: "auto" | "paper" | "inverted";
  /** Accessible label; pass empty string for decorative usage */
  label?: string;
}

const STROKE_BASE = 2.6;

export const NotionFace = React.forwardRef<SVGSVGElement, NotionFaceProps>(
  (
    {
      expression = "neutral",
      hair = "classic",
      accessory = "none",
      facialHair = "none",
      tone = "ink",
      frame = "none",
      size = "md",
      collar = true,
      lookAtCursor = false,
      blink = true,
      flip = false,
      surface = "auto",
      label,
      className,
      style,
      ...props
    },
    forwardedRef
  ) => {
    const internalRef = React.useRef<SVGSVGElement | null>(null);
    const setRefs = React.useCallback(
      (node: SVGSVGElement | null) => {
        internalRef.current = node;
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef]
    );

    const pixelSize = typeof size === "number" ? size : FACE_SIZE_MAP[size];
    const look = useCursorLook(internalRef, lookAtCursor, 2.3);
    const canBlink =
      blink &&
      expression !== "sleeping" &&
      expression !== "celebrate" &&
      accessory !== "sunglasses";
    const isBlinking = useNaturalBlink(canBlink);

    const toneSpec = FACE_TONES[tone];

    // Ink & paper colors using CSS custom properties so dark mode adapts smoothly
    const cssVars = React.useMemo(() => {
      if (surface === "paper") {
        return {
          "--nf-ink": toneSpec.ink,
          "--nf-paper": toneSpec.paper,
          "--nf-accent": toneSpec.accent,
        } as React.CSSProperties;
      }
      if (surface === "inverted") {
        return {
          "--nf-ink": toneSpec.darkInk,
          "--nf-paper": toneSpec.darkPaper,
          "--nf-accent": toneSpec.darkInk,
        } as React.CSSProperties;
      }
      return {
        "--nf-ink-light": toneSpec.ink,
        "--nf-paper-light": toneSpec.paper,
        "--nf-ink-dark": toneSpec.darkInk,
        "--nf-paper-dark": toneSpec.darkPaper,
      } as React.CSSProperties;
    }, [surface, toneSpec]);

    const inkColor =
      surface === "auto"
        ? "var(--nf-ink, var(--nf-ink-light))"
        : "var(--nf-ink)";
    const paperColor =
      surface === "auto"
        ? "var(--nf-paper, var(--nf-paper-light))"
        : "var(--nf-paper)";

    // Eye offset for thinking / looking
    const expressionLookX = expression === "thinking" ? 1.8 : 0;
    const expressionLookY =
      expression === "thinking" ? -1.4 : expression === "sad" ? 1.1 : 0;
    const pupilX = (lookAtCursor ? look.x : 0) + expressionLookX;
    const pupilY = (lookAtCursor ? look.y : 0) + expressionLookY;

    const ariaLabel =
      label !== undefined ? label : `Notion-style face with ${expression} expression`;
    const isDecorative = ariaLabel === "";

    const strokeW = pixelSize <= 28 ? 3.0 : STROKE_BASE;

    return (
      <svg
        ref={setRefs}
        width={pixelSize}
        height={pixelSize}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role={isDecorative ? undefined : "img"}
        aria-label={isDecorative ? undefined : ariaLabel}
        aria-hidden={isDecorative ? true : undefined}
        className={cn(
          "inline-block shrink-0 select-none overflow-visible",
          surface === "auto" &&
            "[--nf-ink:var(--nf-ink-light)] [--nf-paper:var(--nf-paper-light)] dark:[--nf-ink:var(--nf-ink-dark)] dark:[--nf-paper:var(--nf-paper-dark)]",
          className
        )}
        style={{ ...cssVars, ...style }}
        {...props}
      >
        {/* Optional Frame */}
        {frame === "circle" && (
          <circle
            cx="60"
            cy="60"
            r="56"
            fill={paperColor}
            stroke={inkColor}
            strokeWidth={strokeW}
          />
        )}
        {frame === "squircle" && (
          <rect
            x="5"
            y="5"
            width="110"
            height="110"
            rx="28"
            fill={paperColor}
            stroke={inkColor}
            strokeWidth={strokeW}
          />
        )}

        <g
          style={{
            transform: flip ? "scaleX(-1)" : undefined,
            transformOrigin: "60px 60px",
            transition: "transform 180ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Back Hair Layers (behind ears & face) */}
          {hair === "bob" && (
            <path
              d="M 27 56 C 25 32, 40 20, 60 20 C 80 20, 95 32, 93 56 L 95 84 C 95 90, 88 92, 82 88 L 80 54 L 40 54 L 38 88 C 32 92, 25 90, 25 84 Z"
              fill={inkColor}
              stroke={inkColor}
              strokeWidth={strokeW}
              strokeLinejoin="round"
            />
          )}
          {hair === "wavy" && (
            <path
              d="M 26 54 C 24 28, 42 18, 60 18 C 78 18, 96 28, 94 54 C 98 66, 92 78, 95 92 C 92 98, 84 96, 80 90 L 79 52 L 41 52 L 40 90 C 36 96, 28 98, 25 92 C 28 78, 22 66, 26 54 Z"
              fill={inkColor}
              stroke={inkColor}
              strokeWidth={strokeW}
              strokeLinejoin="round"
            />
          )}
          {hair === "bun" && (
            <g>
              <circle
                cx="60"
                cy="19"
                r="13.5"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth={strokeW}
              />
              <path
                d="M 53 15 C 57 12, 64 12, 67 16"
                stroke={paperColor}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          )}
          {hair === "curly" && (
            <g fill={inkColor}>
              <circle cx="32" cy="46" r="10" />
              <circle cx="88" cy="46" r="10" />
              <circle cx="30" cy="58" r="7.5" />
              <circle cx="90" cy="58" r="7.5" />
            </g>
          )}

          {/* Classic Notion Neck & Crewneck Collar */}
          {collar && (
            <g>
              {/* Shoulders / Sweater */}
              <path
                d="M 27 114 C 29 101, 41 96, 51 95 L 69 95 C 79 96, 91 101, 93 114"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth={strokeW}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Neck */}
              <path
                d="M 51.5 86 L 51.5 96 C 54 101, 66 101, 68.5 96 L 68.5 86 Z"
                fill={paperColor}
                stroke={inkColor}
                strokeWidth={strokeW}
                strokeLinejoin="round"
              />
              {/* Crisp collar highlight */}
              <path
                d="M 48 96 C 53 103, 67 103, 72 96"
                stroke={paperColor}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Ears */}
          <g>
            <path
              d="M 35 55 C 28 54, 27 66, 35 68"
              fill={paperColor}
              stroke={inkColor}
              strokeWidth={strokeW}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 32.5 59.5 C 30.8 61, 31.2 63.5, 33.2 64"
              stroke={inkColor}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M 85 55 C 92 54, 93 66, 85 68"
              fill={paperColor}
              stroke={inkColor}
              strokeWidth={strokeW}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 87.5 59.5 C 89.2 61, 88.8 63.5, 86.8 64"
              stroke={inkColor}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          {/* Earrings */}
          {accessory === "earrings" && (
            <g>
              <circle
                cx="31.5"
                cy="70.5"
                r="3.2"
                fill={paperColor}
                stroke={inkColor}
                strokeWidth="2.1"
              />
              <circle
                cx="88.5"
                cy="70.5"
                r="3.2"
                fill={paperColor}
                stroke={inkColor}
                strokeWidth="2.1"
              />
            </g>
          )}

          {/* Head Base */}
          <path
            d="M 35 55 C 35 31, 85 31, 85 55 C 85 75, 76 90.5, 60 91 C 44 90.5, 35 75, 35 55 Z"
            fill={paperColor}
            stroke={inkColor}
            strokeWidth={strokeW}
            strokeLinejoin="round"
          />

          {/* Facial Hair Layer (under mouth/nose so expressions stay readable) */}
          {facialHair === "beard" && (
            <path
              d="M 36.5 64 C 37 78, 46 91, 60 91.5 C 74 91, 83 78, 83.5 64 C 81 67, 77 69, 71 69.5 C 67 69, 63 68.5, 60 68.5 C 57 68.5, 53 69, 49 69.5 C 43 69, 39 67, 36.5 64 Z"
              fill={inkColor}
            />
          )}
          {facialHair === "beard" && (
            /* Clean paper cutout behind mouth so expression stays crystal clear */
            <ellipse cx="60" cy="76.5" rx="11.5" ry="6.2" fill={paperColor} />
          )}
          {facialHair === "stubble" && (
            <g fill={inkColor} opacity="0.65">
              <circle cx="43" cy="76" r="1" />
              <circle cx="47" cy="81" r="1" />
              <circle cx="52" cy="85" r="1" />
              <circle cx="57" cy="87" r="1" />
              <circle cx="63" cy="87" r="1" />
              <circle cx="68" cy="85" r="1" />
              <circle cx="73" cy="81" r="1" />
              <circle cx="77" cy="76" r="1" />
              <circle cx="49" cy="77" r="0.9" />
              <circle cx="71" cy="77" r="0.9" />
              <circle cx="55" cy="83" r="0.9" />
              <circle cx="65" cy="83" r="0.9" />
              <circle cx="60" cy="85" r="0.9" />
            </g>
          )}
          {facialHair === "goatee" && (
            <path
              d="M 52.5 82.5 C 54 88.5, 57 90.5, 60 90.5 C 63 90.5, 66 88.5, 67.5 82.5 C 64.5 84.5, 55.5 84.5, 52.5 82.5 Z"
              fill={inkColor}
            />
          )}

          {/* Cheek Blush Accessory */}
          {accessory === "blush" && (
            <g stroke={inkColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.55">
              <line x1="39.5" y1="68.5" x2="42" y2="65" />
              <line x1="42.5" y1="69" x2="45" y2="65.5" />
              <line x1="45.5" y1="68.5" x2="48" y2="65" />
              <line x1="72" y1="68.5" x2="74.5" y2="65" />
              <line x1="75" y1="69" x2="77.5" y2="65.5" />
              <line x1="78" y1="68.5" x2="80.5" y2="65" />
            </g>
          )}

          {/* Bandage Accessory */}
          {accessory === "bandaid" && (
            <g transform="rotate(-14 75 68)">
              <rect
                x="68"
                y="64"
                width="14"
                height="6.2"
                rx="2.6"
                fill={paperColor}
                stroke={inkColor}
                strokeWidth="1.7"
              />
              <circle cx="72" cy="67.1" r="0.65" fill={inkColor} />
              <circle cx="78" cy="67.1" r="0.65" fill={inkColor} />
              <line
                x1="73.5"
                y1="64.5"
                x2="73.5"
                y2="69.7"
                stroke={inkColor}
                strokeWidth="1"
                opacity="0.45"
              />
              <line
                x1="76.5"
                y1="64.5"
                x2="76.5"
                y2="69.7"
                stroke={inkColor}
                strokeWidth="1"
                opacity="0.45"
              />
            </g>
          )}

          {/* Nose (Minimal Editorial Ink Bridge) */}
          <path
            d="M 59.5 55.5 C 59.5 61.5, 62 64.5, 58.2 66.5"
            stroke={inkColor}
            strokeWidth={strokeW * 0.85}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Eyebrows by Expression */}
          <g
            stroke={inkColor}
            strokeWidth={strokeW * 0.92}
            strokeLinecap="round"
            style={{
              transition: "transform 160ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {expression === "neutral" && (
              <>
                <path d="M 42.5 48 C 45.5 46.5, 51 46.5, 54 48" />
                <path d="M 66 48 C 69 46.5, 74.5 46.5, 77.5 48" />
              </>
            )}
            {expression === "happy" && (
              <>
                <path d="M 42.5 47 C 46 44.5, 51 44.8, 54 46.8" />
                <path d="M 66 46.8 C 69 44.8, 74 44.5, 77.5 47" />
              </>
            )}
            {expression === "excited" && (
              <>
                <path d="M 42 45.5 C 46 42.5, 51.5 43, 54.5 45.5" />
                <path d="M 65.5 45.5 C 68.5 43, 74 42.5, 78 45.5" />
              </>
            )}
            {expression === "thinking" && (
              <>
                <path d="M 42.5 48.5 C 46 48, 51 48, 54 48.5" />
                <path d="M 65.5 46.5 C 69 43, 74.5 43.2, 77.5 46" />
              </>
            )}
            {expression === "surprised" && (
              <>
                <path d="M 42.5 44.5 C 46 41.2, 51 41.2, 54 44.5" />
                <path d="M 66 44.5 C 69 41.2, 74 41.2, 77.5 44.5" />
              </>
            )}
            {expression === "cool" && (
              <>
                <path d="M 42.5 49 L 54 49" />
                <path d="M 66 48.5 C 69.5 46, 74.5 46, 77.5 47.5" />
              </>
            )}
            {expression === "wink" && (
              <>
                <path d="M 42.5 47.5 C 46 45.5, 51 45.5, 54 47.5" />
                <path d="M 66 46 C 69.5 43.5, 74.5 44, 77.5 46.5" />
              </>
            )}
            {expression === "nervous" && (
              <>
                <path d="M 42.5 49.5 C 46 47.5, 50.5 45.8, 54 45.5" />
                <path d="M 66 45.5 C 69.5 45.8, 74 47.5, 77.5 49.5" />
              </>
            )}
            {expression === "sad" && (
              <>
                <path d="M 42.5 50 C 46 48.5, 50.5 46.5, 53.5 45.5" />
                <path d="M 66.5 45.5 C 69.5 46.5, 74 48.5, 77.5 50" />
              </>
            )}
            {expression === "celebrate" && (
              <>
                <path d="M 42 46 C 46 43, 51 43.2, 54.5 46" />
                <path d="M 65.5 46 C 69 43.2, 74 43, 78 46" />
              </>
            )}
            {expression === "sleeping" && (
              <>
                <path d="M 43 49.5 C 46 48.5, 51 48.5, 53.5 49.5" />
                <path d="M 66.5 49.5 C 69 48.5, 74 48.5, 77 49.5" />
              </>
            )}
            {expression === "angry" && (
              <>
                <path d="M 42.5 45.5 L 54.5 50" />
                <path d="M 77.5 45.5 L 65.5 50" />
              </>
            )}
          </g>

          {/* Eyes Layer */}
          <g
            style={{
              transform: `translate(${pupilX}px, ${pupilY}px)`,
              transition: "transform 110ms ease-out",
            }}
          >
            {isBlinking ? (
              <g stroke={inkColor} strokeWidth={strokeW} strokeLinecap="round">
                <path d="M 44 57 L 53 57" />
                <path d="M 67 57 L 76 57" />
              </g>
            ) : expression === "celebrate" ? (
              <g stroke={inkColor} strokeWidth={strokeW} strokeLinecap="round">
                <path d="M 43.5 58.5 C 45.5 53.5, 51.5 53.5, 53.5 58.5" />
                <path d="M 66.5 58.5 C 68.5 53.5, 74.5 53.5, 76.5 58.5" />
              </g>
            ) : expression === "sleeping" ? (
              <g stroke={inkColor} strokeWidth={strokeW} strokeLinecap="round">
                <path d="M 43.5 56.5 C 45.8 60.2, 51.2 60.2, 53.5 56.5" />
                <path d="M 66.5 56.5 C 68.8 60.2, 74.2 60.2, 76.5 56.5" />
              </g>
            ) : expression === "wink" ? (
              <g>
                <path
                  d="M 43.5 57.5 C 46 54, 51 54, 53.5 57.5"
                  stroke={inkColor}
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                />
                <circle cx="71.5" cy="57" r="3.1" fill={inkColor} />
                <circle cx="72.4" cy="55.8" r="0.9" fill={paperColor} />
              </g>
            ) : expression === "surprised" ? (
              <g>
                <circle
                  cx="48.5"
                  cy="57"
                  r="4.5"
                  fill={paperColor}
                  stroke={inkColor}
                  strokeWidth="2.2"
                />
                <circle cx="48.5" cy="57" r="1.9" fill={inkColor} />
                <circle
                  cx="71.5"
                  cy="57"
                  r="4.5"
                  fill={paperColor}
                  stroke={inkColor}
                  strokeWidth="2.2"
                />
                <circle cx="71.5" cy="57" r="1.9" fill={inkColor} />
              </g>
            ) : expression === "cool" ? (
              <g>
                <path
                  d="M 43.5 55.5 L 53.5 55.5"
                  stroke={inkColor}
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                />
                <path d="M 45.8 55.5 A 2.7 2.7 0 0 0 51.2 55.5 Z" fill={inkColor} />
                <path
                  d="M 66.5 55.5 L 76.5 55.5"
                  stroke={inkColor}
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                />
                <path d="M 68.8 55.5 A 2.7 2.7 0 0 0 74.2 55.5 Z" fill={inkColor} />
              </g>
            ) : expression === "excited" ? (
              <g>
                <circle cx="48.5" cy="56.8" r="3.5" fill={inkColor} />
                <circle cx="49.7" cy="55.4" r="1.1" fill={paperColor} />
                <circle cx="71.5" cy="56.8" r="3.5" fill={inkColor} />
                <circle cx="72.7" cy="55.4" r="1.1" fill={paperColor} />
              </g>
            ) : expression === "nervous" ? (
              <g>
                <circle
                  cx="48.5"
                  cy="57"
                  r="3.8"
                  fill={paperColor}
                  stroke={inkColor}
                  strokeWidth="2.1"
                />
                <circle cx="48.5" cy="57" r="1.6" fill={inkColor} />
                <circle
                  cx="71.5"
                  cy="57"
                  r="3.8"
                  fill={paperColor}
                  stroke={inkColor}
                  strokeWidth="2.1"
                />
                <circle cx="71.5" cy="57" r="1.6" fill={inkColor} />
              </g>
            ) : (
              /* neutral, happy, thinking, sad, angry */
              <g>
                <circle cx="48.5" cy="57" r="3.0" fill={inkColor} />
                <circle cx="71.5" cy="57" r="3.0" fill={inkColor} />
                {expression === "happy" && (
                  <>
                    <circle cx="49.5" cy="55.8" r="0.9" fill={paperColor} />
                    <circle cx="72.5" cy="55.8" r="0.9" fill={paperColor} />
                  </>
                )}
              </g>
            )}
          </g>

          {/* Mustache (above mouth) */}
          {facialHair === "mustache" && (
            <path
              d="M 48 72.5 C 51.5 68.5, 57 69, 60 71.2 C 63 69, 68.5 68.5, 72 72.5 C 68.5 73.5, 63.5 73, 60 72 C 56.5 73, 51.5 73.5, 48 72.5 Z"
              fill={inkColor}
              stroke={inkColor}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          )}

          {/* Mouth Layer by Expression */}
          <g
            stroke={inkColor}
            strokeWidth={strokeW * 0.92}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {expression === "neutral" && (
              <path d="M 52.5 76 C 55.5 78.2, 64.5 78.2, 67.5 76" />
            )}
            {expression === "happy" && (
              <path
                d="M 50.5 74.5 C 53 81.2, 67 81.2, 69.5 74.5"
                fill="none"
              />
            )}
            {expression === "excited" && (
              <path
                d="M 49.5 73.5 C 52 83.2, 68 83.2, 70.5 73.5 Z"
                fill={inkColor}
              />
            )}
            {expression === "excited" && (
              <path
                d="M 52.5 74.8 L 67.5 74.8"
                stroke={paperColor}
                strokeWidth="2.1"
              />
            )}
            {expression === "thinking" && (
              <path d="M 54 76.5 C 57.5 75.5, 62.5 75, 66 76.5" />
            )}
            {expression === "surprised" && (
              <ellipse
                cx="60"
                cy="77"
                rx="4.2"
                ry="5.2"
                fill={inkColor}
              />
            )}
            {expression === "cool" && (
              <path d="M 52.5 76.5 C 58 77.5, 65 76, 69.5 73.2" />
            )}
            {expression === "wink" && (
              <path d="M 51 75.5 C 55.5 80.5, 65.5 80, 69.5 74" />
            )}
            {expression === "nervous" && (
              <path d="M 50.5 77.2 C 52.8 74.8, 55.2 79.5, 57.6 77.2 C 60 74.8, 62.4 79.5, 64.8 77.2 C 66.8 75.2, 68.2 77.5, 69.5 76.8" />
            )}
            {expression === "sad" && (
              <path d="M 52.5 79 C 55.5 75, 64.5 75, 67.5 79" />
            )}
            {expression === "celebrate" && (
              <>
                <path
                  d="M 49 73 C 51.5 83.8, 68.5 83.8, 71 73 Z"
                  fill={inkColor}
                />
                <path
                  d="M 52 74.5 L 68 74.5"
                  stroke={paperColor}
                  strokeWidth="2.2"
                />
              </>
            )}
            {expression === "sleeping" && (
              <ellipse
                cx="60"
                cy="76.8"
                rx="2.6"
                ry="2.2"
                fill="none"
              />
            )}
            {expression === "angry" && (
              <path d="M 51.5 78.8 C 55.5 74.5, 64.5 74.5, 68.5 78.8" />
            )}
          </g>

          {/* Eyewear Accessories (over eyes) */}
          {accessory === "round-glasses" && (
            <g stroke={inkColor} strokeWidth="2.2" fill="none">
              <circle cx="48.5" cy="57" r="9.2" />
              <circle cx="71.5" cy="57" r="9.2" />
              <path d="M 57.7 57 C 59 55.4, 61 55.4, 62.3 57" />
              <line x1="35.5" y1="55.5" x2="39.3" y2="56.5" />
              <line x1="80.7" y1="56.5" x2="84.5" y2="55.5" />
            </g>
          )}
          {accessory === "square-glasses" && (
            <g stroke={inkColor} strokeWidth="2.3" fill="none">
              <rect x="39" y="50" width="19" height="14" rx="3.2" />
              <rect x="62" y="50" width="19" height="14" rx="3.2" />
              <line x1="58" y1="55.5" x2="62" y2="55.5" />
              <line x1="35.2" y1="54.5" x2="39" y2="54.5" />
              <line x1="81" y1="54.5" x2="84.8" y2="54.5" />
            </g>
          )}
          {accessory === "sunglasses" && (
            <g>
              <rect
                x="38.5"
                y="50"
                width="19.5"
                height="13.5"
                rx="3.8"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth="2"
              />
              <rect
                x="62"
                y="50"
                width="19.5"
                height="13.5"
                rx="3.8"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth="2"
              />
              <line
                x1="57.5"
                y1="54.5"
                x2="62.5"
                y2="54.5"
                stroke={inkColor}
                strokeWidth="2.5"
              />
              <line
                x1="35"
                y1="54"
                x2="38.5"
                y2="54"
                stroke={inkColor}
                strokeWidth="2.2"
              />
              <line
                x1="81.5"
                y1="54"
                x2="85"
                y2="54"
                stroke={inkColor}
                strokeWidth="2.2"
              />
              {/* Crisp reflection glints */}
              <line
                x1="43"
                y1="59"
                x2="47.5"
                y2="53.5"
                stroke={paperColor}
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <line
                x1="66.5"
                y1="59"
                x2="71"
                y2="53.5"
                stroke={paperColor}
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </g>
          )}
          {accessory === "monocle" && (
            <g stroke={inkColor} fill="none">
              <circle cx="71.5" cy="57" r="9.5" strokeWidth="2.2" />
              <path
                d="M 80.5 60 C 84 71, 82 82, 78 92"
                strokeWidth="1.5"
                strokeDasharray="2.5 2.5"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Front Hair Layers */}
          {hair === "classic" && (
            <g>
              <path
                d="M 33.5 55 C 32 35, 42 22, 61 21 C 78 20.5, 89 32, 87 54 C 84.5 46, 80 41, 74 39 C 65 43, 52 44, 41 42 C 37.5 45, 35.5 49, 33.5 55 Z"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth={strokeW * 0.85}
                strokeLinejoin="round"
              />
              {/* Notion editorial highlight lines */}
              <path
                d="M 48 29 C 56 26.5, 67 27, 74 31"
                stroke={paperColor}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          )}

          {hair === "curly" && (
            <g>
              <path
                d="M 33 52 C 28 43, 33 31, 43 28 C 46 21, 57 19, 64 23 C 73 20, 84 25, 85 35 C 91 40, 90 50, 85 53 C 83 45, 77 41, 71 42 C 67 37, 56 37, 51 42 C 44 40, 36 44, 33 52 Z"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth={strokeW * 0.8}
                strokeLinejoin="round"
              />
              <path
                d="M 47 29 C 51 26, 56 26.5, 59 29"
                stroke={paperColor}
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M 67 28 C 71 26, 76 27.5, 78 31"
                stroke={paperColor}
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </g>
          )}

          {hair === "bob" && (
            <g>
              <path
                d="M 32 50 C 33 30, 44 21, 60 21 C 76 21, 87 30, 88 50 L 82 42 L 72 42 L 69 37 L 66 42 L 38 42 Z"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth={strokeW * 0.8}
                strokeLinejoin="round"
              />
              <path
                d="M 47 29 C 55 27, 65 27, 73 29"
                stroke={paperColor}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          )}

          {hair === "bun" && (
            <g>
              <path
                d="M 34.5 53 C 34 34, 44 25, 60 25 C 76 25, 86 34, 85.5 53 C 83 44, 76 38, 60 38 C 44 38, 37 44, 34.5 53 Z"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth={strokeW * 0.8}
                strokeLinejoin="round"
              />
              <path
                d="M 48 31.5 C 55 29.5, 65 29.5, 72 31.5"
                stroke={paperColor}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
          )}

          {hair === "wavy" && (
            <g>
              <path
                d="M 33 52 C 32 32, 44 21, 60 21 C 76 21, 88 32, 87 52 C 83 44, 75 40, 62 36 C 53 41, 41 44, 33 52 Z"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth={strokeW * 0.8}
                strokeLinejoin="round"
              />
              <path
                d="M 46 31 C 52 27.5, 58 27, 62 29"
                stroke={paperColor}
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </g>
          )}

          {hair === "spiky" && (
            <g>
              <path
                d="M 34.5 52 C 33 41, 36 33, 41 29 L 39 21 L 49 26 L 54 16 L 62 24 L 71 17 L 73 26 L 83 24 L 80 33 C 85 37, 87 44, 85.5 52 C 82 44, 75 40, 60 40 C 45 40, 38 44, 34.5 52 Z"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth={strokeW * 0.8}
                strokeLinejoin="round"
              />
            </g>
          )}

          {hair === "buzz" && (
            <path
              d="M 35 51 C 36 33, 46 27, 60 27 C 74 27, 84 33, 85 51 C 82 43, 75 39, 60 39 C 45 39, 38 43, 35 51 Z"
              fill={inkColor}
              stroke={inkColor}
              strokeWidth={strokeW * 0.65}
              strokeLinejoin="round"
            />
          )}

          {hair === "beanie" && (
            <g>
              {/* Crown */}
              <path
                d="M 33 43 C 34 22, 46 16, 60 16 C 74 16, 86 22, 87 43 Z"
                fill={inkColor}
                stroke={inkColor}
                strokeWidth={strokeW * 0.85}
                strokeLinejoin="round"
              />
              {/* Knit top pom nub */}
              <circle cx="60" cy="14" r="4.5" fill={inkColor} />
              {/* Ribbed folded cuff */}
              <rect
                x="30.5"
                y="37"
                width="59"
                height="11.5"
                rx="5.5"
                fill={paperColor}
                stroke={inkColor}
                strokeWidth={strokeW * 0.9}
              />
              <line x1="41" y1="38.5" x2="41" y2="47" stroke={inkColor} strokeWidth="1.7" />
              <line x1="50.5" y1="38.5" x2="50.5" y2="47" stroke={inkColor} strokeWidth="1.7" />
              <line x1="60" y1="38.5" x2="60" y2="47" stroke={inkColor} strokeWidth="1.7" />
              <line x1="69.5" y1="38.5" x2="69.5" y2="47" stroke={inkColor} strokeWidth="1.7" />
              <line x1="79" y1="38.5" x2="79" y2="47" stroke={inkColor} strokeWidth="1.7" />
            </g>
          )}

          {hair === "none" && (
            <path
              d="M 48 37 C 53 34, 62 34, 67 36.5"
              stroke={inkColor}
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.35"
            />
          )}

          {/* Ambient Expression Ink Accents */}
          {expression === "nervous" && (
            <path
              className="animate-face-sweat"
              d="M 90 36 C 90 36, 95 43, 95 46.5 C 95 49.5, 92.8 51.5, 90 51.5 C 87.2 51.5, 85 49.5, 85 46.5 C 85 43, 90 36, 90 36 Z"
              fill={paperColor}
              stroke={inkColor}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
          )}

          {expression === "excited" && (
            <g
              className="animate-face-spark"
              stroke={inkColor}
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <line x1="20" y1="26" x2="26" y2="31" />
              <line x1="16" y1="37" x2="23" y2="38" />
              <line x1="100" y1="26" x2="94" y2="31" />
              <line x1="104" y1="37" x2="97" y2="38" />
            </g>
          )}

          {expression === "celebrate" && (
            <g className="animate-face-spark" stroke={inkColor} strokeWidth="2.1" strokeLinecap="round">
              {/* Minimal celebratory 4-point spark & dash */}
              <path d="M 22 25 L 22 33 M 18 29 L 26 29" />
              <path d="M 98 24 L 98 32 M 94 28 L 102 28" />
              <circle cx="29" cy="18" r="1.8" fill={inkColor} stroke="none" />
              <circle cx="91" cy="17" r="1.8" fill={inkColor} stroke="none" />
            </g>
          )}

          {expression === "sleeping" && (
            <g
              className="animate-face-zzz"
              stroke={inkColor}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M 91 33 L 98 33 L 91 40 L 98 40" />
              <path d="M 101 21 L 106 21 L 101 26 L 106 26" strokeWidth="1.7" />
            </g>
          )}

          {expression === "thinking" && (
            <g fill={inkColor}>
              <circle cx="92" cy="36" r="1.6" />
              <circle cx="97" cy="30" r="2.2" />
              <circle cx="103" cy="23" r="3" fill={paperColor} stroke={inkColor} strokeWidth="1.8" />
            </g>
          )}

          {expression === "angry" && (
            <g stroke={inkColor} strokeWidth="2" strokeLinecap="round">
              <path d="M 92 27 C 94 30, 94 32, 92 35" />
              <path d="M 100 27 C 98 30, 98 32, 100 35" />
              <path d="M 92 27 C 95 29, 97 29, 100 27" />
              <path d="M 92 35 C 95 33, 97 33, 100 35" />
            </g>
          )}
        </g>
      </svg>
    );
  }
);

NotionFace.displayName = "NotionFace";
