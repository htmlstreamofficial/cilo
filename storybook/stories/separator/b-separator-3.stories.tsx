import type { Meta, StoryObj } from "@storybook/react-vite";

import { SeparatorMenu } from "@/blocks/separator/b-separator-3";

const meta: Meta<typeof SeparatorMenu> = {
  title: "Blocks/Separator/SeparatorMenu",
  component: SeparatorMenu,
};

export default meta;
type Story = StoryObj<typeof SeparatorMenu>;

export const Default: Story = {};
