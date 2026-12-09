import type { Meta, StoryObj } from "@storybook/react-vite";

import { RefundStatusStepper } from "@/blocks/stepper/b-stepper-10";

const meta: Meta<typeof RefundStatusStepper> = {
  title: "Blocks/Stepper/RefundStatusStepper",
  component: RefundStatusStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RefundStatusStepper>;

export const Default: Story = {};
