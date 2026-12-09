import type { Meta, StoryObj } from "@storybook/react-vite";

import { SonnerUndoRestore } from "@/blocks/sonner/b-sonner-6";
import { withToaster } from "../lib/toaster";

const meta: Meta<typeof SonnerUndoRestore> = {
  title: "Blocks/Sonner/SonnerUndoRestore",
  component: SonnerUndoRestore,
  decorators: [withToaster],
};

export default meta;
type Story = StoryObj<typeof SonnerUndoRestore>;

export const Default: Story = {};
