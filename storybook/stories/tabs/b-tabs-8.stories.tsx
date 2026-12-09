import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsWithContent } from "@/blocks/tabs/b-tabs-8";

const meta: Meta<typeof TabsWithContent> = {
  title: "Blocks/Tabs/TabsWithContent",
  component: TabsWithContent,
};

export default meta;
type Story = StoryObj<typeof TabsWithContent>;

export const Default: Story = {};
