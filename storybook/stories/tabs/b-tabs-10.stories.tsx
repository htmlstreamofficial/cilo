import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsLineDisabled } from "@/blocks/tabs/b-tabs-10";

const meta: Meta<typeof TabsLineDisabled> = {
  title: "Blocks/Tabs/TabsLineDisabled",
  component: TabsLineDisabled,
};

export default meta;
type Story = StoryObj<typeof TabsLineDisabled>;

export const Default: Story = {};
