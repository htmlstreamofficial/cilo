import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsLineWithContent } from "@/blocks/tabs/b-tabs-9";

const meta: Meta<typeof TabsLineWithContent> = {
  title: "Blocks/Tabs/TabsLineWithContent",
  component: TabsLineWithContent,
};

export default meta;
type Story = StoryObj<typeof TabsLineWithContent>;

export const Default: Story = {};
