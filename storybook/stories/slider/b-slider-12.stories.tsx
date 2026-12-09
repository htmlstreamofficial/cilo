import type { Meta, StoryObj } from "@storybook/react-vite";

import { StepButtonsSlider } from "@/blocks/slider/b-slider-12";

const meta: Meta<typeof StepButtonsSlider> = {
  title: "Blocks/Slider/StepButtonsSlider",
  component: StepButtonsSlider,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof StepButtonsSlider>;

export const Default: Story = {};
