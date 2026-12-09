import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsWithDropdown } from "@/blocks/tabs/b-tabs-11";

const meta: Meta<typeof TabsWithDropdown> = {
  title: "Blocks/Tabs/TabsWithDropdown",
  component: TabsWithDropdown,
};

export default meta;
type Story = StoryObj<typeof TabsWithDropdown>;

export const Default: Story = {};
