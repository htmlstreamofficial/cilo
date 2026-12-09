import type { Meta, StoryObj } from "@storybook/react-vite";

import { StickyGroupHeaders } from "@/blocks/item/b-item-26";

const meta: Meta<typeof StickyGroupHeaders> = {
  title: "Blocks/Item/StickyGroupHeaders",
  component: StickyGroupHeaders,
};

export default meta;
type Story = StoryObj<typeof StickyGroupHeaders>;

export const Default: Story = {};
