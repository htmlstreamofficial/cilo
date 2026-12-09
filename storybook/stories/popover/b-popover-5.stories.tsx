import type { Meta, StoryObj } from "@storybook/react-vite";

import { PopoverInDialog } from "@/blocks/popover/b-popover-5";

const meta: Meta<typeof PopoverInDialog> = {
  title: "Blocks/Popover/PopoverInDialog",
  component: PopoverInDialog,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PopoverInDialog>;

export const Default: Story = {};
