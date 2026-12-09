import type { Meta, StoryObj } from "@storybook/react-vite";

import { SettlingApprovalCard } from "@/blocks/card/b-card-12";

const meta: Meta<typeof SettlingApprovalCard> = {
  title: "Blocks/Card/SettlingApprovalCard",
  component: SettlingApprovalCard,
};

export default meta;
type Story = StoryObj<typeof SettlingApprovalCard>;

export const Default: Story = {};
