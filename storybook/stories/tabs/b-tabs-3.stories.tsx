import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsVertical } from "@/blocks/tabs/b-tabs-3";

const meta: Meta<typeof TabsVertical> = {
  title: "Blocks/Tabs/TabsVertical",
  component: TabsVertical,
};

export default meta;
type Story = StoryObj<typeof TabsVertical>;

export const Default: Story = {};
