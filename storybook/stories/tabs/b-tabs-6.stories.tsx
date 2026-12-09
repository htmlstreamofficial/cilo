import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsVariantsAlignment } from "@/blocks/tabs/b-tabs-6";

const meta: Meta<typeof TabsVariantsAlignment> = {
  title: "Blocks/Tabs/TabsVariantsAlignment",
  component: TabsVariantsAlignment,
};

export default meta;
type Story = StoryObj<typeof TabsVariantsAlignment>;

export const Default: Story = {};
