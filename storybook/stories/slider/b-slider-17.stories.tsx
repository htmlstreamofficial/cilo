import type { Meta, StoryObj } from "@storybook/react-vite";

import { HistogramRangeSlider } from "@/blocks/slider/b-slider-17";

const meta: Meta<typeof HistogramRangeSlider> = {
  title: "Blocks/Slider/HistogramRangeSlider",
  component: HistogramRangeSlider,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof HistogramRangeSlider>;

export const Default: Story = {};
