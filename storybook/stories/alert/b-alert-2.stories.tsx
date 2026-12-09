import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertBasic } from "@/blocks/alert/b-alert-2";

const meta: Meta<typeof AlertBasic> = {
  title: "Blocks/Alert/AlertBasic",
  component: AlertBasic,
};

export default meta;
type Story = StoryObj<typeof AlertBasic>;

export const Default: Story = {};
