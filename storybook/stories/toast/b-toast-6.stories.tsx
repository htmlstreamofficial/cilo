import * as React from "react";
import type { Decorator, Meta, StoryObj } from "@storybook/react-vite";

import { ToastConnectionStatus } from "@/blocks/toast/b-toast-6";
import { withBaseToaster } from "../lib/base-toaster";

// The block reads navigator.onLine on window events; the story shadows it and fires those events.
function setOnline(online: boolean) {
  Object.defineProperty(navigator, "onLine", {
    configurable: true,
    get: () => online,
  });
  window.dispatchEvent(new Event(online ? "online" : "offline"));
}

function ConnectionScript({ steps }: { steps: boolean[] }) {
  React.useEffect(() => {
    const timers = steps.map((online, index) =>
      setTimeout(() => setOnline(online), 500 + index * 2500),
    );
    return () => {
      timers.forEach(clearTimeout);
      delete (navigator as { onLine?: boolean }).onLine;
      window.dispatchEvent(new Event("online"));
    };
  }, [steps]);

  return null;
}

function withConnection(steps: boolean[]): Decorator {
  return (Story) => (
    <>
      <Story />
      <ConnectionScript steps={steps} />
    </>
  );
}

const meta: Meta<typeof ToastConnectionStatus> = {
  title: "Blocks/Toast/ToastConnectionStatus",
  component: ToastConnectionStatus,
  decorators: [withBaseToaster],
};

export default meta;
type Story = StoryObj<typeof ToastConnectionStatus>;

export const Default: Story = {};

export const Offline: Story = { decorators: [withConnection([false])] };

export const BackOnline: Story = {
  decorators: [withConnection([false, true])],
};
