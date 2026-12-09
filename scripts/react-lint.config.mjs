// The eslint.config.mjs create-next-app writes (Next 16), which scripts/react-lint.ts runs over published files.
// Off: no-html-link-for-pages, matching <a href> against routes only the consumer's own app/ and pages/ hold.
import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
]);
