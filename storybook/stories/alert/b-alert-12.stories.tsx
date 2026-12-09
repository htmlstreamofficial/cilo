import type { Meta, StoryObj } from "@storybook/react-vite";

import { SessionExpiryAlert } from "@/blocks/alert/b-alert-12";

const meta: Meta<typeof SessionExpiryAlert> = {
  title: "Blocks/Alert/SessionExpiryAlert",
  component: SessionExpiryAlert,
};

export default meta;
type Story = StoryObj<typeof SessionExpiryAlert>;

export const Default: Story = {};
