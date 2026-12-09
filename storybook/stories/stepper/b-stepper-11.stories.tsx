import type { Meta, StoryObj } from "@storybook/react-vite";

import { CenteredStepper } from "@/blocks/stepper/b-stepper-11";

const meta: Meta<typeof CenteredStepper> = {
  title: "Blocks/Stepper/CenteredStepper",
  component: CenteredStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CenteredStepper>;

export const Default: Story = {};
