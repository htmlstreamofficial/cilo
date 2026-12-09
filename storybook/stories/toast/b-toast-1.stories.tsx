import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToastDemo } from "@/blocks/toast/b-toast-1";
import { withBaseToaster } from "../lib/base-toaster";

const meta: Meta<typeof ToastDemo> = {
  title: "Blocks/Toast/ToastDemo",
  component: ToastDemo,
  decorators: [withBaseToaster],
};

export default meta;
type Story = StoryObj<typeof ToastDemo>;

export const Default: Story = {};
