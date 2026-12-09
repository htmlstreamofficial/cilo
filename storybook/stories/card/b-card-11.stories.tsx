import type { Meta, StoryObj } from "@storybook/react-vite";

import { OrderSummaryCard } from "@/blocks/card/b-card-11";

const meta: Meta<typeof OrderSummaryCard> = {
  title: "Blocks/Card/OrderSummaryCard",
  component: OrderSummaryCard,
};

export default meta;
type Story = StoryObj<typeof OrderSummaryCard>;

export const Default: Story = {};
