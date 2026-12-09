import type { Meta, StoryObj } from "@storybook/react-vite";

import { PopoverSides } from "@/blocks/popover/b-popover-6";

const meta: Meta<typeof PopoverSides> = {
  title: "Blocks/Popover/PopoverSides",
  component: PopoverSides,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PopoverSides>;

export const Default: Story = {};
