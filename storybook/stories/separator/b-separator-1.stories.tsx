import type { Meta, StoryObj } from "@storybook/react-vite";

import { SeparatorDemo } from "@/blocks/separator/b-separator-1";

const meta: Meta<typeof SeparatorDemo> = {
  title: "Blocks/Separator/SeparatorDemo",
  component: SeparatorDemo,
};

export default meta;
type Story = StoryObj<typeof SeparatorDemo>;

export const Default: Story = {};
