import type { Meta, StoryObj } from "@storybook/react-vite";

import { StackingActionsAlert } from "@/blocks/alert/b-alert-11";

const meta: Meta<typeof StackingActionsAlert> = {
  title: "Blocks/Alert/StackingActionsAlert",
  component: StackingActionsAlert,
};

export default meta;
type Story = StoryObj<typeof StackingActionsAlert>;

export const Default: Story = {};
