import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertColors } from "@/blocks/alert/b-alert-5";

const meta: Meta<typeof AlertColors> = {
  title: "Blocks/Alert/AlertColors",
  component: AlertColors,
};

export default meta;
type Story = StoryObj<typeof AlertColors>;

export const Default: Story = {};
