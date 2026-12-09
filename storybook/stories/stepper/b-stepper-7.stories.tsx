import type { Meta, StoryObj } from "@storybook/react-vite";

import { CompactStepper } from "@/blocks/stepper/b-stepper-7";

const meta: Meta<typeof CompactStepper> = {
  title: "Blocks/Stepper/CompactStepper",
  component: CompactStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CompactStepper>;

export const Default: Story = {};
