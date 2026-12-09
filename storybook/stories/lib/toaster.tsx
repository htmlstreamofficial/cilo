import type { Decorator } from "@storybook/react-vite";

import { Toaster } from "@/components/ui/sonner";

// Storybook toggles .dark itself (no next-themes provider), so the mode global is passed on.
export const withToaster: Decorator = (Story, context) => (
  <>
    <Story />
    <Toaster theme={context.globals.mode === "dark" ? "dark" : "light"} />
  </>
);
