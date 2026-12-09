import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsIconOnly } from "@/blocks/tabs/b-tabs-7";

const meta: Meta<typeof TabsIconOnly> = {
  title: "Blocks/Tabs/TabsIconOnly",
  component: TabsIconOnly,
};

export default meta;
type Story = StoryObj<typeof TabsIconOnly>;

export const Default: Story = {};
