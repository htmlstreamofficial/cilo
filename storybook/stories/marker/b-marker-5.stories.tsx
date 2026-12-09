import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerSeparator } from "@/blocks/marker/b-marker-5";

const meta: Meta<typeof MarkerSeparator> = {
  title: "Blocks/Marker/MarkerSeparator",
  component: MarkerSeparator,
};

export default meta;
type Story = StoryObj<typeof MarkerSeparator>;

export const Default: Story = {};
