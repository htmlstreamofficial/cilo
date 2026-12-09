import type { Meta, StoryObj } from "@storybook/react-vite";

import { IntegrationConnectionItems } from "@/blocks/item/b-item-16";

const meta: Meta<typeof IntegrationConnectionItems> = {
  title: "Blocks/Item/IntegrationConnectionItems",
  component: IntegrationConnectionItems,
};

export default meta;
type Story = StoryObj<typeof IntegrationConnectionItems>;

export const Default: Story = {};
