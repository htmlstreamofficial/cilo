import type {
  ITEM_KINDS,
  SHARED_VARIANT,
  STOCK_PRIMITIVES,
  VARIANTS,
} from "./constants.ts";

export type Variant = (typeof VARIANTS)[number];
export type SourceVariant = Variant | typeof SHARED_VARIANT;
export type StockPrimitive = (typeof STOCK_PRIMITIVES)[number];
export type ItemKind = (typeof ITEM_KINDS)[number];
