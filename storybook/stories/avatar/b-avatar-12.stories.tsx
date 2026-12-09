import type { Meta, StoryObj } from "@storybook/react-vite";

import { OverflowMembersPopover } from "@/blocks/avatar/b-avatar-12";

const meta: Meta<typeof OverflowMembersPopover> = {
  title: "Blocks/Avatar/OverflowMembersPopover",
  component: OverflowMembersPopover,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof OverflowMembersPopover>;

export const Default: Story = {};
