import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerShimmer } from "@/blocks/marker/b-marker-4";

const meta: Meta<typeof MarkerShimmer> = {
  title: "Blocks/Marker/MarkerShimmer",
  component: MarkerShimmer,
};

export default meta;
type Story = StoryObj<typeof MarkerShimmer>;

export const Default: Story = {};
