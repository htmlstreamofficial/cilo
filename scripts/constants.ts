export const CN_CLASS_REGEXP = /\bcn-[\w-]+\b/;

// Our blocks; components (registry:ui) take children and props by design.
export const BLOCK_NAME = /^b-[a-z0-9-]+$/;

// Props a block's root takes that are seams, not content, whatever their default: callbacks, the
// controlled/uncontrolled state pair, styling, a link target, timings and the clock belong to the app.
export const SEAM_PARAMS = new Set([
  "className",
  "value",
  "open",
  "current",
  "href",
  "interval",
  "delay",
  "highlightFor",
  "duration",
  "now",
]);
export const SEAM_PARAM_PATTERNS = [/^on[A-Z]/, /^default[A-Z]/, /Href$/];
