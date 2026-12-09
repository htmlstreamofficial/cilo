import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChargeLimitSlider } from "@/blocks/slider/b-slider-16";

const meta: Meta<typeof ChargeLimitSlider> = {
  title: "Blocks/Slider/ChargeLimitSlider",
  component: ChargeLimitSlider,
};

export default meta;
type Story = StoryObj<typeof ChargeLimitSlider>;

export const Default: Story = {};
