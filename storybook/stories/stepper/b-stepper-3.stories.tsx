import type { Meta, StoryObj } from "@storybook/react-vite";

import { OptionalStepStepper } from "@/blocks/stepper/b-stepper-3";

const meta: Meta<typeof OptionalStepStepper> = {
  title: "Blocks/Stepper/OptionalStepStepper",
  component: OptionalStepStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof OptionalStepStepper>;

export const Default: Story = {};
