import type { Meta, StoryObj } from "@storybook/react-vite";

import { SliderNamedStops } from "@/blocks/slider/b-slider-7";

const meta: Meta<typeof SliderNamedStops> = {
  title: "Blocks/Slider/SliderNamedStops",
  component: SliderNamedStops,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SliderNamedStops>;

export const Default: Story = {};
