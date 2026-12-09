import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupedStatusChecklist } from "@/blocks/item/b-item-24";

const meta: Meta<typeof GroupedStatusChecklist> = {
  title: "Blocks/Item/GroupedStatusChecklist",
  component: GroupedStatusChecklist,
};

export default meta;
type Story = StoryObj<typeof GroupedStatusChecklist>;

export const Default: Story = {};
