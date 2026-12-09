import type { Preview } from "@storybook/react-vite";

import "./tailwind.css";
import config from "./preview-config.ts";

// The toolbars and decorator live in preview-config.ts.
// Storybook reads storySort from this file's text, never through an import, so it is written here:
// files load in string order (b-button-10 before b-button-2), and a numeric compare keeps block order.
export default {
  ...config,
  parameters: {
    ...config.parameters,
    options: {
      storySort: (a, b) =>
        a.importPath.localeCompare(b.importPath, undefined, { numeric: true }),
    },
  },
} satisfies Preview;
