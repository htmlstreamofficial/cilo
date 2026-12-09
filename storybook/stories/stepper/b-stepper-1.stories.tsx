import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckoutStepper } from "@/blocks/stepper/b-stepper-1";

const meta: Meta<typeof CheckoutStepper> = {
  title: "Blocks/Stepper/CheckoutStepper",
  component: CheckoutStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CheckoutStepper>;

export const Default: Story = {};
