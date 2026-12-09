import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsLine } from "@/blocks/tabs/b-tabs-2";

const meta: Meta<typeof TabsLine> = {
  title: "Blocks/Tabs/TabsLine",
  component: TabsLine,
};

export default meta;
type Story = StoryObj<typeof TabsLine>;

export const Default: Story = {};
