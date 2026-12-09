import type { Meta, StoryObj } from "@storybook/react-vite";

import { SonnerWithAction } from "@/blocks/sonner/b-sonner-5";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof SonnerWithAction> = {
  title: "Blocks/Sonner/SonnerWithAction",
  component: SonnerWithAction,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof SonnerWithAction>;

export const Default: Story = {};
