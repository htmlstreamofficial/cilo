import { type Registry } from "shadcn/schema";

import { COMPONENTS } from "#registry/components/_registry";
import { THEMES } from "#registry/shared/themes/index";

import { BLOCKS } from "./blocks/_registry";

// Blocks and components extend stock shadcn primitives, installed by bare name in the consumer's
// own style — this catalog never ships a primitive or utils, only what is ours.
export const items: Registry["items"] = [...THEMES, ...COMPONENTS, ...BLOCKS];
