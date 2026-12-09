import type { Meta, StoryObj } from "@storybook/react-vite";

import { SliderVertical } from "@/blocks/slider/b-slider-4";

const meta: Meta<typeof SliderVertical> = {
  title: "Blocks/Slider/SliderVertical",
  component: SliderVertical,
};

export default meta;
type Story = StoryObj<typeof SliderVertical>;

export const Default: Story = {};
