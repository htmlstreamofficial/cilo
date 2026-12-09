import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertActionExample } from "@/blocks/alert/b-alert-4";

const meta: Meta<typeof AlertActionExample> = {
  title: "Blocks/Alert/AlertActionExample",
  component: AlertActionExample,
};

export default meta;
type Story = StoryObj<typeof AlertActionExample>;

export const Default: Story = {};
