import type { Meta, StoryObj } from "@storybook/react-vite";

import { InlineValuePopover } from "@/blocks/popover/b-popover-12";

const meta: Meta<typeof InlineValuePopover> = {
  title: "Blocks/Popover/InlineValuePopover",
  component: InlineValuePopover,
  decorators: [
    (Story) => (
      <div className="flex min-h-[28rem] items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InlineValuePopover>;

export const Default: Story = {};
