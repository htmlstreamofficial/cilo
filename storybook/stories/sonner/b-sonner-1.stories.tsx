import type { Meta, StoryObj } from "@storybook/react-vite";

import { SonnerBasic } from "@/blocks/sonner/b-sonner-1";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof SonnerBasic> = {
  title: "Blocks/Sonner/SonnerBasic",
  component: SonnerBasic,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof SonnerBasic>;

export const Default: Story = {};
