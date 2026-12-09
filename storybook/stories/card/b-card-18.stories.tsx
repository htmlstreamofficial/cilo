import type { Meta, StoryObj } from "@storybook/react-vite";

import { DividedSummaryCard } from "@/blocks/card/b-card-18";

const meta: Meta<typeof DividedSummaryCard> = {
  title: "Blocks/Card/DividedSummaryCard",
  component: DividedSummaryCard,
};

export default meta;
type Story = StoryObj<typeof DividedSummaryCard>;

export const Default: Story = {};
