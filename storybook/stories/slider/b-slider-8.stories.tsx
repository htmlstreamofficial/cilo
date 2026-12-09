import type { Meta, StoryObj } from "@storybook/react-vite";

import { SliderOpacity } from "@/blocks/slider/b-slider-8";

const meta: Meta<typeof SliderOpacity> = {
  title: "Blocks/Slider/SliderOpacity",
  component: SliderOpacity,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SliderOpacity>;

export const Default: Story = {};
