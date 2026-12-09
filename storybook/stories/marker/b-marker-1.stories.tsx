import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerDemo } from "@/blocks/marker/b-marker-1";

const meta: Meta<typeof MarkerDemo> = {
  title: "Blocks/Marker/MarkerDemo",
  component: MarkerDemo,
};

export default meta;
type Story = StoryObj<typeof MarkerDemo>;

export const Default: Story = {};
