import type { Meta, StoryObj } from "@storybook/react-vite";

import { SliderRange } from "@/blocks/slider/b-slider-2";

const meta: Meta<typeof SliderRange> = {
  title: "Blocks/Slider/SliderRange",
  component: SliderRange,
};

export default meta;
type Story = StoryObj<typeof SliderRange>;

export const Default: Story = {};
