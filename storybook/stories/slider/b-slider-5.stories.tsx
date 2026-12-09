import type { Meta, StoryObj } from "@storybook/react-vite";

import { SliderControlled } from "@/blocks/slider/b-slider-5";

const meta: Meta<typeof SliderControlled> = {
  title: "Blocks/Slider/SliderControlled",
  component: SliderControlled,
};

export default meta;
type Story = StoryObj<typeof SliderControlled>;

export const Default: Story = {};
