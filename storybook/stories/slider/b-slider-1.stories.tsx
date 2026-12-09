import type { Meta, StoryObj } from "@storybook/react-vite";

import { SliderDemo } from "@/blocks/slider/b-slider-1";

const meta: Meta<typeof SliderDemo> = {
  title: "Blocks/Slider/SliderDemo",
  component: SliderDemo,
};

export default meta;
type Story = StoryObj<typeof SliderDemo>;

export const Default: Story = {};
