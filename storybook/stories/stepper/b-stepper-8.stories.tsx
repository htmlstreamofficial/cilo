import type { Meta, StoryObj } from "@storybook/react-vite";

import { LinkedStepper } from "@/blocks/stepper/b-stepper-8";

const meta: Meta<typeof LinkedStepper> = {
  title: "Blocks/Stepper/LinkedStepper",
  component: LinkedStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LinkedStepper>;

export const Default: Story = {};
