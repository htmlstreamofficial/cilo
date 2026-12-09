import { type Registry } from "shadcn/schema";

import { ciloTheme } from "./cilo";
import { greigeTheme } from "./greige";
import { mauveTheme } from "./mauve";
import { mistTheme } from "./mist";
import { neutralTheme } from "./neutral";
import { oliveTheme } from "./olive";
import { sageTheme } from "./sage";
import { sandTheme } from "./sand";
import { slateTheme } from "./slate";
import { stoneTheme } from "./stone";
import { taupeTheme } from "./taupe";
import { zincTheme } from "./zinc";

// Cilo's own palette, the default, then one file per base color in a fixed order; combined here
// and spliced into _registry.ts's items array.
export const THEMES: Registry["items"] = [
  ciloTheme,
  greigeTheme,
  neutralTheme,
  stoneTheme,
  zincTheme,
  mauveTheme,
  oliveTheme,
  mistTheme,
  taupeTheme,
  sandTheme,
  slateTheme,
  sageTheme,
];
