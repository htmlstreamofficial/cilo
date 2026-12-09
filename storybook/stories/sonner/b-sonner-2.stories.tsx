import type { Meta, StoryObj } from "@storybook/react-vite";

import { SonnerWithDescription } from "@/blocks/sonner/b-sonner-2";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof SonnerWithDescription> = {
  title: "Blocks/Sonner/SonnerWithDescription",
  component: SonnerWithDescription,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof SonnerWithDescription>;

export const Default: Story = {};
