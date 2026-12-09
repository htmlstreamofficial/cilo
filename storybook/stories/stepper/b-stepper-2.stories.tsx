import type { Meta, StoryObj } from "@storybook/react-vite";

import { VerticalStepper } from "@/blocks/stepper/b-stepper-2";

const meta: Meta<typeof VerticalStepper> = {
  title: "Blocks/Stepper/VerticalStepper",
  component: VerticalStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof VerticalStepper>;

export const Default: Story = {};
