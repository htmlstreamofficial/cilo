import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsDisabled } from "@/blocks/tabs/b-tabs-4";

const meta: Meta<typeof TabsDisabled> = {
  title: "Blocks/Tabs/TabsDisabled",
  component: TabsDisabled,
};

export default meta;
type Story = StoryObj<typeof TabsDisabled>;

export const Default: Story = {};
