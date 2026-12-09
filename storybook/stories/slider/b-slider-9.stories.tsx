import type { Meta, StoryObj } from "@storybook/react-vite";

import { RangeSliderWithInputs } from "@/blocks/slider/b-slider-9";

const meta: Meta<typeof RangeSliderWithInputs> = {
  title: "Blocks/Slider/RangeSliderWithInputs",
  component: RangeSliderWithInputs,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RangeSliderWithInputs>;

export const Default: Story = {};
