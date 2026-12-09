import type { Meta, StoryObj } from "@storybook/react-vite";

import { RememberedLayout } from "@/blocks/resizable/b-resizable-9";

const meta: Meta<typeof RememberedLayout> = {
  title: "Blocks/Resizable/RememberedLayout",
  component: RememberedLayout,
};

export default meta;
type Story = StoryObj<typeof RememberedLayout>;

export const Default: Story = {};
