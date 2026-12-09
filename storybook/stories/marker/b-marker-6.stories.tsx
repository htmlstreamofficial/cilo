import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerBorder } from "@/blocks/marker/b-marker-6";

const meta: Meta<typeof MarkerBorder> = {
  title: "Blocks/Marker/MarkerBorder",
  component: MarkerBorder,
};

export default meta;
type Story = StoryObj<typeof MarkerBorder>;

export const Default: Story = {};
