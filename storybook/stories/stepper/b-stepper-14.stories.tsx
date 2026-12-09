import type { Meta, StoryObj } from "@storybook/react-vite";

import { GatedFinishStepper } from "@/blocks/stepper/b-stepper-14";

const meta: Meta<typeof GatedFinishStepper> = {
  title: "Blocks/Stepper/GatedFinishStepper",
  component: GatedFinishStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof GatedFinishStepper>;

export const Default: Story = {};
