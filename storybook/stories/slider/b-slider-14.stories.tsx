import type { Meta, StoryObj } from "@storybook/react-vite";

import { TimeScrubberSlider } from "@/blocks/slider/b-slider-14";

const meta: Meta<typeof TimeScrubberSlider> = {
  title: "Blocks/Slider/TimeScrubberSlider",
  component: TimeScrubberSlider,
};

export default meta;
type Story = StoryObj<typeof TimeScrubberSlider>;

export const Default: Story = {};
