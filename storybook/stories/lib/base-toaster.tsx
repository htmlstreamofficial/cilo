import type { Decorator } from "@storybook/react-vite";

import { Toaster } from "@/components/ui/toast";

// Blocks call the app-wide `toast` manager; the app mounts one Toaster near its root.
export const withBaseToaster: Decorator = (Story) => (
  <div className="flex min-h-64 items-center justify-center">
    <Story />
    <Toaster />
  </div>
);
