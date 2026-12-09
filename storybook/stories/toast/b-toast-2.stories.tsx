import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToastTypes } from "@/blocks/toast/b-toast-2";
import { withBaseToaster } from "../lib/base-toaster";

const meta: Meta<typeof ToastTypes> = {
  title: "Blocks/Toast/ToastTypes",
  component: ToastTypes,
  decorators: [withBaseToaster],
};

export default meta;
type Story = StoryObj<typeof ToastTypes>;

export const Default: Story = {};
