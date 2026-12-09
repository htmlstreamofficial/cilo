import type { Meta, StoryObj } from "@storybook/react-vite";

import { ValidatedStepper } from "@/blocks/stepper/b-stepper-6";

const meta: Meta<typeof ValidatedStepper> = {
  title: "Blocks/Stepper/ValidatedStepper",
  component: ValidatedStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ValidatedStepper>;

export const Default: Story = {};
