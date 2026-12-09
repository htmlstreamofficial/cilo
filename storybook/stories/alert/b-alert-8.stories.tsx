import type { Meta, StoryObj } from "@storybook/react-vite";

import { ConsequenceAlert } from "@/blocks/alert/b-alert-8";

const meta: Meta<typeof ConsequenceAlert> = {
  title: "Blocks/Alert/ConsequenceAlert",
  component: ConsequenceAlert,
};

export default meta;
type Story = StoryObj<typeof ConsequenceAlert>;

export const Default: Story = {};
