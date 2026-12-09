import type { Meta, StoryObj } from "@storybook/react-vite";

import { SliderDisabled } from "@/blocks/slider/b-slider-6";

const meta: Meta<typeof SliderDisabled> = {
  title: "Blocks/Slider/SliderDisabled",
  component: SliderDisabled,
};

export default meta;
type Story = StoryObj<typeof SliderDisabled>;

export const Default: Story = {};
