import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const ASPECT_RATIO_BLOCKS = [
  block("b-aspect-ratio-1", {
    title: "Aspect Ratio Demo",
    description:
      "shadcn's aspect ratio demo: a 16:9 frame whose photo fills and crops to it.",
    categories: ["aspect-ratio-examples"],
    deps: ["aspect-ratio"],
    shadcnExample: "AspectRatioDemo",
    shadcnAdapted: "next/image replaced by img",
  }),
  block("b-aspect-ratio-2", {
    title: "Square Aspect Ratio",
    description:
      "shadcn's Square example: a grayscale photo filling a 1:1 frame up to 12rem wide, cropped to cover it inside a rounded, muted box.",
    categories: ["aspect-ratio-examples"],
    deps: ["aspect-ratio"],
    shadcnExample: "AspectRatioSquare",
    shadcnAdapted: "next/image replaced by img",
  }),
  block("b-aspect-ratio-3", {
    title: "Portrait Aspect Ratio",
    description:
      "shadcn's Portrait example: a grayscale photo filling a tall 9:16 frame up to 10rem wide, cropped to cover it inside a rounded, muted box.",
    categories: ["aspect-ratio-examples"],
    deps: ["aspect-ratio"],
    shadcnExample: "AspectRatioPortrait",
    shadcnAdapted: "next/image replaced by img",
  }),
  block("b-aspect-ratio-4", {
    title: "Generating Aspect Ratio",
    description:
      "A frame that holds the picture's 3:2 ratio while it is queued, generated and loaded, so nothing moves when the image lands, showing a spinner, then the picture or a labeled fallback.",
    categories: ["aspect-ratio-examples"],
    deps: ["aspect-ratio", "spinner", "utils"],
  }),
  block("b-aspect-ratio-5", {
    title: "Product Tile Aspect Ratio",
    description:
      "A product tile whose photo keeps a fixed frame while status badges sit over its top edge, with the name and stock under it.",
    categories: ["aspect-ratio-examples"],
    deps: ["aspect-ratio", "badge"],
  }),
  block("b-aspect-ratio-6", {
    title: "Focal Point Aspect Ratio",
    description:
      "One photo cropped to 16:9, 1:1 and 9:16 frames around focal-point data supplied with it, so an off-center subject stays in every crop; the caption says the frames are crops.",
    categories: ["aspect-ratio-examples"],
    deps: ["aspect-ratio", "utils"],
  }),
  block("b-aspect-ratio-7", {
    title: "Cover Photo Picker Aspect Ratio",
    description:
      "A 3:1 cover slot that keeps its shape empty (No cover yet), previewing a chosen file through an object URL its owner revokes, replaced or removed; Remove hands focus back to the choose button.",
    categories: ["aspect-ratio-examples"],
    deps: ["aspect-ratio", "button"],
  }),
  block("b-aspect-ratio-8", {
    title: "Switching Source Aspect Ratio",
    description:
      "A 4:3 frame whose photo switches from pressed thumbnails, holding its shape while caption and alt name the new one; only the current photo's load or error can change it.",
    categories: ["aspect-ratio-examples"],
    deps: ["aspect-ratio", "utils", "toggle-group"],
  }),
];
