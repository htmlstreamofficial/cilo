import type { Meta, StoryObj } from "@storybook/react-vite";

import { OptionalLimitSlider } from "@/blocks/slider/b-slider-13";

const meta: Meta<typeof OptionalLimitSlider> = {
  title: "Blocks/Slider/OptionalLimitSlider",
  component: OptionalLimitSlider,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof OptionalLimitSlider>;

export const Default: Story = {};
