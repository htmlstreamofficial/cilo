import type { Item } from "#registry/types";

// Status colors paired as shadcn pairs destructive: the base is the fill and the text on its /10 tint
// (-700/-800/-600 light, -400 dark), the -foreground the text on the solid fill. Literal OKLCH.
const STATUS = {
  light: {
    success: "oklch(50.8% 0.118 165.612)",
    "success-foreground": "oklch(98.5% 0 0)",
    warning: "oklch(47.6% 0.114 61.907)",
    "warning-foreground": "oklch(98.5% 0 0)",
    info: "oklch(54.1% 0.281 293.009)",
    "info-foreground": "oklch(98.5% 0 0)",
  },
  dark: {
    success: "oklch(76.5% 0.177 163.223)",
    "success-foreground": "oklch(21% 0.006 285.885)",
    warning: "oklch(85.2% 0.199 91.936)",
    "warning-foreground": "oklch(21% 0.006 285.885)",
    info: "oklch(70.2% 0.183 293.541)",
    "info-foreground": "oklch(21% 0.006 285.885)",
  },
};

export const STATUS_CSS_VARS: Item["cssVars"] = STATUS;
