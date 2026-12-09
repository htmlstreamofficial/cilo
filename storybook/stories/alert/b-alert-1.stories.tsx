import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDemo } from "@/blocks/alert/b-alert-1";

const meta: Meta<typeof AlertDemo> = {
  title: "Blocks/Alert/AlertDemo",
  component: AlertDemo,
};

export default meta;
type Story = StoryObj<typeof AlertDemo>;

export const Default: Story = {};
