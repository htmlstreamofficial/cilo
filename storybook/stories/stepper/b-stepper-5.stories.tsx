import type { Meta, StoryObj } from "@storybook/react-vite";

import { OrderProgressStepper } from "@/blocks/stepper/b-stepper-5";

const meta: Meta<typeof OrderProgressStepper> = {
  title: "Blocks/Stepper/OrderProgressStepper",
  component: OrderProgressStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof OrderProgressStepper>;

export const Default: Story = {};
