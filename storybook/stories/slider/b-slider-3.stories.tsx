import type { Meta, StoryObj } from "@storybook/react-vite";

import { SliderMultiple } from "@/blocks/slider/b-slider-3";

const meta: Meta<typeof SliderMultiple> = {
  title: "Blocks/Slider/SliderMultiple",
  component: SliderMultiple,
};

export default meta;
type Story = StoryObj<typeof SliderMultiple>;

export const Default: Story = {};
