import type { ReactNode } from "react";

import { FaceStudioBlock } from "@/components/face-studio-block";
import {
  CursorLookDemo,
  FaceAttachDemo,
  FaceButtonDemo,
  FaceDemo,
  FacesKitDemo,
  FaceTypesDemo,
} from "@/app/demo/[name]/demos";

export const demos: Record<
  string,
  { name: string; components: Record<string, ReactNode> }
> = {
  "face-studio": {
    name: "face-studio",
    components: {
      Default: <FaceStudioBlock />,
    },
  },
  "faces-kit": {
    name: "faces-kit",
    components: {
      Default: <FacesKitDemo />,
    },
  },
  face: {
    name: "face",
    components: {
      Default: <FaceDemo />,
    },
  },
  "face-attach": {
    name: "face-attach",
    components: {
      Default: <FaceAttachDemo />,
    },
  },
  "face-button": {
    name: "face-button",
    components: {
      Default: <FaceButtonDemo />,
    },
  },
  "use-cursor-look": {
    name: "use-cursor-look",
    components: {
      Default: <CursorLookDemo />,
    },
  },
  "face-types": {
    name: "face-types",
    components: {
      Default: <FaceTypesDemo />,
    },
  },
};
