import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelsBelowStepper } from "@/blocks/stepper/b-stepper-9";

const meta: Meta<typeof LabelsBelowStepper> = {
  title: "Blocks/Stepper/LabelsBelowStepper",
  component: LabelsBelowStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LabelsBelowStepper>;

export const Default: Story = {};
