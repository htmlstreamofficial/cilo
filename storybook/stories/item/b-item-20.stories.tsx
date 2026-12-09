import type { Meta, StoryObj } from "@storybook/react-vite";

import { ReflowingMemberRows } from "@/blocks/item/b-item-20";

const meta: Meta<typeof ReflowingMemberRows> = {
  title: "Blocks/Item/ReflowingMemberRows",
  component: ReflowingMemberRows,
};

export default meta;
type Story = StoryObj<typeof ReflowingMemberRows>;

export const Default: Story = {};
