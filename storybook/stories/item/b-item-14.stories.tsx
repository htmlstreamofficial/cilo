import type { Meta, StoryObj } from "@storybook/react-vite";

import { AnnotatedItem } from "@/blocks/item/b-item-14";

const meta: Meta<typeof AnnotatedItem> = {
  title: "Blocks/Item/AnnotatedItem",
  component: AnnotatedItem,
};

export default meta;
type Story = StoryObj<typeof AnnotatedItem>;

export const Default: Story = {};
