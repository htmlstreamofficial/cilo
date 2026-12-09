import type { Meta, StoryObj } from "@storybook/react-vite";

import { AspectRatioSquare } from "@/blocks/aspect-ratio/b-aspect-ratio-2";

const meta: Meta<typeof AspectRatioSquare> = {
  title: "Blocks/AspectRatio/AspectRatioSquare",
  component: AspectRatioSquare,
};

export default meta;
type Story = StoryObj<typeof AspectRatioSquare>;

export const Default: Story = {};
