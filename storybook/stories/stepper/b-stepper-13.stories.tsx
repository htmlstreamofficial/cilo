import type { Meta, StoryObj } from "@storybook/react-vite";

import { AsyncCheckStepper } from "@/blocks/stepper/b-stepper-13";

const meta: Meta<typeof AsyncCheckStepper> = {
  title: "Blocks/Stepper/AsyncCheckStepper",
  component: AsyncCheckStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AsyncCheckStepper>;

export const Default: Story = {};
