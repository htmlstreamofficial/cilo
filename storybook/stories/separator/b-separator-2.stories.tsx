import type { Meta, StoryObj } from "@storybook/react-vite";

import { SeparatorVertical } from "@/blocks/separator/b-separator-2";

const meta: Meta<typeof SeparatorVertical> = {
  title: "Blocks/Separator/SeparatorVertical",
  component: SeparatorVertical,
};

export default meta;
type Story = StoryObj<typeof SeparatorVertical>;

export const Default: Story = {};
