import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDestructive } from "@/blocks/alert/b-alert-3";

const meta: Meta<typeof AlertDestructive> = {
  title: "Blocks/Alert/AlertDestructive",
  component: AlertDestructive,
};

export default meta;
type Story = StoryObj<typeof AlertDestructive>;

export const Default: Story = {};
