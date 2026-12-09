import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToastPromise } from "@/blocks/toast/b-toast-3";
import { withBaseToaster } from "../lib/base-toaster";

const meta: Meta<typeof ToastPromise> = {
  title: "Blocks/Toast/ToastPromise",
  component: ToastPromise,
  decorators: [withBaseToaster],
};

export default meta;
type Story = StoryObj<typeof ToastPromise>;

export const Default: Story = {};
