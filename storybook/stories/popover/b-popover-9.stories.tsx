import type { Meta, StoryObj } from "@storybook/react-vite";

import { NotificationsPopover } from "@/blocks/popover/b-popover-9";

const meta: Meta<typeof NotificationsPopover> = {
  title: "Blocks/Popover/NotificationsPopover",
  component: NotificationsPopover,
};

export default meta;
type Story = StoryObj<typeof NotificationsPopover>;

export const Default: Story = {};
