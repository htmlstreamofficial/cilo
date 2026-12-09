import type { Meta, StoryObj } from "@storybook/react-vite";

import { OfflineSync } from "@/blocks/spinner/b-spinner-11";

// The browser updates navigator.onLine before it fires the event; a story does both, as a lost
// connection would, and each story starts from the browser's own value again.
function go(type: "online" | "offline") {
  Object.defineProperty(navigator, "onLine", {
    configurable: true,
    get: () => type === "online",
  });
  window.dispatchEvent(new Event(type));
}

const meta: Meta<typeof OfflineSync> = {
  title: "Blocks/Spinner/OfflineSync",
  component: OfflineSync,
  beforeEach: () => () => {
    delete (navigator as { onLine?: boolean }).onLine;
  },
};

export default meta;
type Story = StoryObj<typeof OfflineSync>;

export const Default: Story = {};

export const Offline: Story = {
  play: async () => {
    go("offline");
  },
};

// Offline, then the connection comes back a few seconds later and the changes resume.
export const Reconnecting: Story = {
  play: async () => {
    go("offline");
    await new Promise((resolve) => setTimeout(resolve, 2500));
    go("online");
  },
};
