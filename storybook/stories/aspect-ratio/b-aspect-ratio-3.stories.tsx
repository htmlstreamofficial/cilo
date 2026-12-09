import type { Meta, StoryObj } from "@storybook/react-vite";

import { AspectRatioPortrait } from "@/blocks/aspect-ratio/b-aspect-ratio-3";

const meta: Meta<typeof AspectRatioPortrait> = {
  title: "Blocks/AspectRatio/AspectRatioPortrait",
  component: AspectRatioPortrait,
};

export default meta;
type Story = StoryObj<typeof AspectRatioPortrait>;

export const Default: Story = {};
