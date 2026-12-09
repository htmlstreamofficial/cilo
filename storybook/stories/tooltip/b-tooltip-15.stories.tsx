import type { Meta, StoryObj } from "@storybook/react-vite";

import { HintsWhenLabelsHide } from "@/blocks/tooltip/b-tooltip-15";

const meta: Meta<typeof HintsWhenLabelsHide> = {
  title: "Blocks/Tooltip/HintsWhenLabelsHide",
  component: HintsWhenLabelsHide,
};

export default meta;
type Story = StoryObj<typeof HintsWhenLabelsHide>;

export const Default: Story = {};

// Below 320px the labels hide and each tooltip turns on.
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
