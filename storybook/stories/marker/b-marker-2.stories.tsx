import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerVariants } from "@/blocks/marker/b-marker-2";

const meta: Meta<typeof MarkerVariants> = {
  title: "Blocks/Marker/MarkerVariants",
  component: MarkerVariants,
};

export default meta;
type Story = StoryObj<typeof MarkerVariants>;

export const Default: Story = {};
