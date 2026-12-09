import type { Meta, StoryObj } from "@storybook/react-vite";

import { InsetSeparatorItems } from "@/blocks/item/b-item-18";

const meta: Meta<typeof InsetSeparatorItems> = {
  title: "Blocks/Item/InsetSeparatorItems",
  component: InsetSeparatorItems,
};

export default meta;
type Story = StoryObj<typeof InsetSeparatorItems>;

export const Default: Story = {};
