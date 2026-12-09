import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsIcons } from "@/blocks/tabs/b-tabs-5";

const meta: Meta<typeof TabsIcons> = {
  title: "Blocks/Tabs/TabsIcons",
  component: TabsIcons,
};

export default meta;
type Story = StoryObj<typeof TabsIcons>;

export const Default: Story = {};
