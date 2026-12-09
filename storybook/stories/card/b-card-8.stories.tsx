import type { Meta, StoryObj } from "@storybook/react-vite";

import { ApprovalCard } from "@/blocks/card/b-card-8";

const meta: Meta<typeof ApprovalCard> = {
  title: "Blocks/Card/ApprovalCard",
  component: ApprovalCard,
};

export default meta;
type Story = StoryObj<typeof ApprovalCard>;

export const Default: Story = {};
