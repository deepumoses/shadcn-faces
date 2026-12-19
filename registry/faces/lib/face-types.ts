export type FaceExpression =
  | "neutral"
  | "happy"
  | "excited"
  | "thinking"
  | "surprised"
  | "cool"
  | "wink"
  | "nervous"
  | "sad"
  | "celebrate"
  | "sleeping"
  | "angry";

export type FaceHairStyle =
  | "classic"
  | "curly"
  | "bob"
  | "bun"
  | "wavy"
  | "spiky"
  | "buzz"
  | "beanie"
  | "none";

export type FaceAccessory =
  | "none"
  | "round-glasses"
  | "square-glasses"
  | "sunglasses"
  | "monocle"
  | "blush"
  | "bandaid"
  | "earrings";

export type FaceFacialHair =
  | "none"
  | "stubble"
  | "mustache"
  | "beard"
  | "goatee";

export type FaceTone =
  | "ink"
  | "graphite"
  | "cobalt"
  | "emerald"
  | "amber"
  | "crimson";

export type FaceFrame = "none" | "circle" | "squircle";

export type FaceSizePreset = "xs" | "sm" | "md" | "lg" | "xl";

export type FacePlacement =
  | "left"
  | "right"
  | "top"
  | "peek-top"
  | "peek-right"
  | "bottom-right";

export interface FaceConfig {
  expression: FaceExpression;
  hair: FaceHairStyle;
  accessory: FaceAccessory;
  facialHair: FaceFacialHair;
  tone: FaceTone;
  frame: FaceFrame;
  collar: boolean;
  lookAtCursor: boolean;
  blink: boolean;
  flip: boolean;
}

export const FACE_SIZE_MAP: Record<FaceSizePreset, number> = {
  xs: 24,
  sm: 32,
  md: 48,
  lg: 72,
  xl: 120,
};

export const FACE_EXPRESSIONS: {
  id: FaceExpression;
  label: string;
  cue: string;
}[] = [
  { id: "neutral", label: "Neutral", cue: "Calm editorial default" },
  { id: "happy", label: "Happy", cue: "Warm open smile" },
  { id: "excited", label: "Excited", cue: "Wide grin and sparks" },
  { id: "thinking", label: "Thinking", cue: "Side glance, raised brow" },
  { id: "surprised", label: "Surprised", cue: "High brows, O mouth" },
  { id: "cool", label: "Cool", cue: "Half-lidded smirk" },
  { id: "wink", label: "Wink", cue: "Playful single-eye wink" },
  { id: "nervous", label: "Nervous", cue: "Wavy mouth and sweat drop" },
  { id: "sad", label: "Sad", cue: "Drooping brows and frown" },
  { id: "celebrate", label: "Celebrate", cue: "Closed arc eyes and laugh" },
  { id: "sleeping", label: "Sleeping", cue: "Peaceful closed eyes" },
  { id: "angry", label: "Angry", cue: "Angled brows and scowl" },
];

export const FACE_HAIRSTYLES: { id: FaceHairStyle; label: string }[] = [
  { id: "classic", label: "Classic Part" },
  { id: "curly", label: "Curly" },
  { id: "bob", label: "Editorial Bob" },
  { id: "bun", label: "Top Bun" },
  { id: "wavy", label: "Wavy" },
  { id: "spiky", label: "Spiky" },
  { id: "buzz", label: "Buzz" },
  { id: "beanie", label: "Beanie" },
  { id: "none", label: "Clean" },
];

export const FACE_ACCESSORIES: { id: FaceAccessory; label: string }[] = [
  { id: "none", label: "None" },
  { id: "round-glasses", label: "Round Glasses" },
  { id: "square-glasses", label: "Square Glasses" },
  { id: "sunglasses", label: "Sunglasses" },
  { id: "monocle", label: "Monocle" },
  { id: "blush", label: "Ink Blush" },
  { id: "bandaid", label: "Bandage" },
  { id: "earrings", label: "Earrings" },
];

export const FACE_FACIAL_HAIR: { id: FaceFacialHair; label: string }[] = [
  { id: "none", label: "Clean" },
  { id: "stubble", label: "Stubble" },
  { id: "mustache", label: "Mustache" },
  { id: "beard", label: "Full Beard" },
  { id: "goatee", label: "Goatee" },
];

export const FACE_TONES: Record<
  FaceTone,
  {
    label: string;
    ink: string;
    paper: string;
    accent: string;
    darkInk: string;
    darkPaper: string;
  }
> = {
  ink: {
    label: "Notion Ink",
    ink: "#161616",
    paper: "#FFFFFF",
    accent: "#161616",
    darkInk: "#F4F5F7",
    darkPaper: "#16191F",
  },
  graphite: {
    label: "Graphite",
    ink: "#374151",
    paper: "#F9FAFB",
    accent: "#4B5563",
    darkInk: "#D1D5DB",
    darkPaper: "#181C23",
  },
  cobalt: {
    label: "Cobalt Ink",
    ink: "#1E3A8A",
    paper: "#FFFFFF",
    accent: "#2563EB",
    darkInk: "#93C5FD",
    darkPaper: "#111827",
  },
  emerald: {
    label: "Pine Ink",
    ink: "#064E3B",
    paper: "#FFFFFF",
    accent: "#059669",
    darkInk: "#6EE7B7",
    darkPaper: "#0F1D19",
  },
  amber: {
    label: "Ochre Ink",
    ink: "#78350F",
    paper: "#FFFDF7",
    accent: "#D97706",
    darkInk: "#FCD34D",
    darkPaper: "#1C1710",
  },
  crimson: {
    label: "Crimson Ink",
    ink: "#7F1D1D",
    paper: "#FFFFFF",
    accent: "#DC2626",
    darkInk: "#FCA5A5",
    darkPaper: "#1E1315",
  },
};

export const FACE_PRESETS: {
  id: string;
  name: string;
  role: string;
  config: Partial<FaceConfig>;
}[] = [
  {
    id: "editor",
    name: "The Editor",
    role: "Classic Notion silhouette",
    config: {
      expression: "happy",
      hair: "classic",
      accessory: "round-glasses",
      facialHair: "none",
      tone: "ink",
      collar: true,
    },
  },
  {
    id: "builder",
    name: "The Builder",
    role: "Curious & focused",
    config: {
      expression: "thinking",
      hair: "curly",
      accessory: "square-glasses",
      facialHair: "stubble",
      tone: "ink",
      collar: true,
    },
  },
  {
    id: "designer",
    name: "The Designer",
    role: "Playful creative",
    config: {
      expression: "wink",
      hair: "bob",
      accessory: "earrings",
      facialHair: "none",
      tone: "cobalt",
      collar: true,
    },
  },
  {
    id: "shipper",
    name: "The Shipper",
    role: "Release-day energy",
    config: {
      expression: "celebrate",
      hair: "beanie",
      accessory: "blush",
      facialHair: "none",
      tone: "ink",
      collar: true,
    },
  },
  {
    id: "reviewer",
    name: "The Reviewer",
    role: "Calm & unbothered",
    config: {
      expression: "cool",
      hair: "bun",
      accessory: "sunglasses",
      facialHair: "none",
      tone: "graphite",
      collar: true,
    },
  },
  {
    id: "guardian",
    name: "The Guardian",
    role: "Destructive action helper",
    config: {
      expression: "nervous",
      hair: "spiky",
      accessory: "bandaid",
      facialHair: "goatee",
      tone: "crimson",
      collar: true,
    },
  },
];
