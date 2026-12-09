import type { Meta, StoryObj } from "@storybook/react-vite";

import { AspectRatioDemo } from "@/blocks/aspect-ratio/b-aspect-ratio-1";

const meta: Meta<typeof AspectRatioDemo> = {
  title: "Blocks/AspectRatio/AspectRatioDemo",
  component: AspectRatioDemo,
};

export default meta;
type Story = StoryObj<typeof AspectRatioDemo>;

export const Default: Story = {};
