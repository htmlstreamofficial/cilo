import type { Meta, StoryObj } from "@storybook/react-vite";

import { TabsWithInputAndButton } from "@/blocks/tabs/b-tabs-12";

const meta: Meta<typeof TabsWithInputAndButton> = {
  title: "Blocks/Tabs/TabsWithInputAndButton",
  component: TabsWithInputAndButton,
};

export default meta;
type Story = StoryObj<typeof TabsWithInputAndButton>;

export const Default: Story = {};
