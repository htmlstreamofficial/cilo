import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToastCloseWithoutCancelling } from "@/blocks/toast/b-toast-5";
import { withBaseToaster } from "../lib/base-toaster";

const meta: Meta<typeof ToastCloseWithoutCancelling> = {
  title: "Blocks/Toast/ToastCloseWithoutCancelling",
  component: ToastCloseWithoutCancelling,
  decorators: [withBaseToaster],
};

export default meta;
type Story = StoryObj<typeof ToastCloseWithoutCancelling>;

export const Default: Story = {};
