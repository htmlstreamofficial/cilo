import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarAndIconStepper } from "@/blocks/stepper/b-stepper-12";

const meta: Meta<typeof AvatarAndIconStepper> = {
  title: "Blocks/Stepper/AvatarAndIconStepper",
  component: AvatarAndIconStepper,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AvatarAndIconStepper>;

export const Default: Story = {};
