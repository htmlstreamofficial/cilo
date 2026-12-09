import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsDemo } from "@/blocks/tabs/b-tabs-1";

const meta: Meta<typeof TabsDemo> = {
  title: "Blocks/Tabs/TabsDemo",
  component: TabsDemo,
};

export default meta;
type Story = StoryObj<typeof TabsDemo>;

export const Default: Story = {};
