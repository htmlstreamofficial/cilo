import type { Meta, StoryObj } from "@storybook/react-vite";

import { RecordDetailDrawer } from "@/blocks/drawer/b-drawer-15";

const meta: Meta<typeof RecordDetailDrawer> = {
  title: "Blocks/Drawer/RecordDetailDrawer",
  component: RecordDetailDrawer,
};

export default meta;
type Story = StoryObj<typeof RecordDetailDrawer>;

export const Default: Story = {};
