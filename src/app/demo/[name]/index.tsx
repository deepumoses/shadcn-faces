import type { ReactNode } from "react";

import {
  CursorLookDemo,
  FaceAttachDemo,
  FaceAvatarStack,
  FaceButtonDanger,
  FaceButtonDemo,
  FaceButtonGroup,
  FaceButtonPeek,
  FaceButtonSleep,
  FaceDemo,
  FaceEmptyState,
  FaceExpressionsGrid,
  FaceFeedbackPicker,
  FaceInputValidation,
  FaceSearchBar,
  FacesKitDemo,
  FaceStatusBadge,
  FaceToastCard,
  FaceTypesDemo,
} from "@/app/demo/[name]/demos";

function Centered({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[360px] w-full items-center justify-center p-8">
      {children}
    </div>
  );
}

export const demos: Record<
  string,
  { name: string; components: Record<string, ReactNode> }
> = {
  "faces-kit": { name: "faces-kit", components: { Default: <FacesKitDemo /> } },
  face: { name: "face", components: { Default: <FaceDemo /> } },
  "face-attach": {
    name: "face-attach",
    components: { Default: <FaceAttachDemo /> },
  },
  "face-button": {
    name: "face-button",
    components: { Default: <FaceButtonDemo /> },
  },
  "use-cursor-look": {
    name: "use-cursor-look",
    components: { Default: <CursorLookDemo /> },
  },
  "face-types": {
    name: "face-types",
    components: { Default: <FaceTypesDemo /> },
  },
  "face-button-peek": {
    name: "face-button-peek",
    components: { Default: <Centered><FaceButtonPeek /></Centered> },
  },
  "face-button-danger": {
    name: "face-button-danger",
    components: { Default: <Centered><FaceButtonDanger /></Centered> },
  },
  "face-button-sleep": {
    name: "face-button-sleep",
    components: { Default: <Centered><FaceButtonSleep /></Centered> },
  },
  "face-button-group": {
    name: "face-button-group",
    components: { Default: <Centered><FaceButtonGroup /></Centered> },
  },
  "face-input-validation": {
    name: "face-input-validation",
    components: { Default: <Centered><FaceInputValidation /></Centered> },
  },
  "face-search-bar": {
    name: "face-search-bar",
    components: { Default: <Centered><FaceSearchBar /></Centered> },
  },
  "face-empty-state": {
    name: "face-empty-state",
    components: { Default: <Centered><FaceEmptyState /></Centered> },
  },
  "face-avatar-stack": {
    name: "face-avatar-stack",
    components: { Default: <Centered><FaceAvatarStack /></Centered> },
  },
  "face-feedback-picker": {
    name: "face-feedback-picker",
    components: { Default: <Centered><FaceFeedbackPicker /></Centered> },
  },
  "face-status-badge": {
    name: "face-status-badge",
    components: { Default: <Centered><FaceStatusBadge /></Centered> },
  },
  "face-toast-card": {
    name: "face-toast-card",
    components: { Default: <Centered><FaceToastCard /></Centered> },
  },
  "face-expressions-grid": {
    name: "face-expressions-grid",
    components: { Default: <div className="p-8"><FaceExpressionsGrid /></div> },
  },
};
