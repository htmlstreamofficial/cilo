import type { Meta, StoryObj } from "@storybook/react-vite";

import { FreeOrderStepper } from "@/blocks/stepper/b-stepper-4";

const meta: Meta<typeof FreeOrderStepper> = {
  title: "Blocks/Stepper/FreeOrderStepper",
  component: FreeOrderStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FreeOrderStepper>;

export const Default: Story = {};
