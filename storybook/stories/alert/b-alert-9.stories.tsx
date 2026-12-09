import type { Meta, StoryObj } from "@storybook/react-vite";

import { RetryAlert } from "@/blocks/alert/b-alert-9";

const meta: Meta<typeof RetryAlert> = {
  title: "Blocks/Alert/RetryAlert",
  component: RetryAlert,
};

export default meta;
type Story = StoryObj<typeof RetryAlert>;

export const Default: Story = {};
