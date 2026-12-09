import type { Meta, StoryObj } from "@storybook/react-vite";

import { SonnerPosition } from "@/blocks/sonner/b-sonner-4";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof SonnerPosition> = {
  title: "Blocks/Sonner/SonnerPosition",
  component: SonnerPosition,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof SonnerPosition>;

export const Default: Story = {};
