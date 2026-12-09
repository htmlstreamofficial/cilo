import type { Meta, StoryObj } from "@storybook/react-vite";

import { NotificationsSheet } from "@/blocks/sheet/b-sheet-6";

const meta: Meta<typeof NotificationsSheet> = {
  title: "Blocks/Sheet/NotificationsSheet",
  component: NotificationsSheet,
};

export default meta;
type Story = StoryObj<typeof NotificationsSheet>;

export const Default: Story = {};
