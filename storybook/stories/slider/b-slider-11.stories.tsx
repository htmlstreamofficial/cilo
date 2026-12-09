import type { Meta, StoryObj } from "@storybook/react-vite";

import { MinimumGapRangeSlider } from "@/blocks/slider/b-slider-11";

const meta: Meta<typeof MinimumGapRangeSlider> = {
  title: "Blocks/Slider/MinimumGapRangeSlider",
  component: MinimumGapRangeSlider,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MinimumGapRangeSlider>;

export const Default: Story = {};
