import type { Meta, StoryObj } from "@storybook/react-vite";

import { SuggestedValueSlider } from "@/blocks/slider/b-slider-10";

const meta: Meta<typeof SuggestedValueSlider> = {
  title: "Blocks/Slider/SuggestedValueSlider",
  component: SuggestedValueSlider,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SuggestedValueSlider>;

export const Default: Story = {};
