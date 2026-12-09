import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemAvatarDemo } from "@/blocks/item/b-item-5";

const meta: Meta<typeof ItemAvatarDemo> = {
  title: "Blocks/Item/ItemAvatarDemo",
  component: ItemAvatarDemo,
};

export default meta;
type Story = StoryObj<typeof ItemAvatarDemo>;

export const Default: Story = {};
