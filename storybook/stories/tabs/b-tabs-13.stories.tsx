import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsWithCounts } from "@/blocks/tabs/b-tabs-13";

const meta: Meta<typeof TabsWithCounts> = {
  title: "Blocks/Tabs/TabsWithCounts",
  component: TabsWithCounts,
};

export default meta;
type Story = StoryObj<typeof TabsWithCounts>;

export const Default: Story = {};
