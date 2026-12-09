import type { Meta, StoryObj } from "@storybook/react-vite";

import { PopoverConfirm } from "@/blocks/popover/b-popover-7";

const meta: Meta<typeof PopoverConfirm> = {
  title: "Blocks/Popover/PopoverConfirm",
  component: PopoverConfirm,
  decorators: [
    (Story) => (
      <div className="flex min-h-80 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PopoverConfirm>;

export const Default: Story = {};
