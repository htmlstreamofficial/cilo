import type { Preview } from "@storybook/react-vite";
import * as React from "react";

import {
  DEFAULT_STYLE,
  SHARED_THEMES as NAMED_STYLES,
} from "@cilo/registry-meta";

import { documentClasses, MODES } from "../stories/lib/document-classes.ts";
import { DEFAULT_THEME, NAMED_THEMES } from "../stories/lib/themes.ts";

// shadcn's setup puts the stock TooltipProvider at the app root (delay 0).
import { TooltipProvider } from "@/components/ui/tooltip";

// Classes go on <html>, not a wrapper div, so portaled content (Select/
// Combobox/Popover/Calendar render into document.body) inherits them too.
function useDocumentClasses(classes: string[]) {
  const key = classes.join(" ");
  React.useEffect(() => {
    if (!key) return;
    document.documentElement.classList.add(...classes);
    return () => document.documentElement.classList.remove(...classes);
  }, [key, classes]);
}

// "style"/"theme"/"mode" apply to every story via the decorator below.
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  globalTypes: {
    mode: {
      name: "Mode",
      description: "Light or dark palette values",
      toolbar: {
        icon: "sun",
        items: [...MODES],
        dynamicTitle: true,
      },
    },
    style: {
      name: "Style",
      description: "shadcn style (vendored registry/shadcn/styles/style-*.css)",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: DEFAULT_STYLE, title: `${DEFAULT_STYLE} (default)` },
          ...NAMED_STYLES.map((style) => ({ value: style, title: style })),
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      name: "Theme",
      description:
        "registry:theme color palette (registry/cilo/shared/themes/)",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: DEFAULT_THEME, title: `${DEFAULT_THEME} (default)` },
          ...NAMED_THEMES.map((theme) => ({ value: theme, title: theme })),
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    mode: "light",
    style: DEFAULT_STYLE,
    theme: DEFAULT_THEME,
  },
  decorators: [
    (Story, context) => {
      useDocumentClasses(documentClasses(context.globals));

      return React.createElement(
        TooltipProvider,
        null,
        React.createElement(Story),
      );
    },
  ],
};

export default preview;
