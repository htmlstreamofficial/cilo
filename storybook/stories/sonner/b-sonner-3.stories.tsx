import type { Meta, StoryObj } from "@storybook/react-vite";

import { SonnerTypes } from "@/blocks/sonner/b-sonner-3";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof SonnerTypes> = {
  title: "Blocks/Sonner/SonnerTypes",
  component: SonnerTypes,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof SonnerTypes>;

export const Default: Story = {};
