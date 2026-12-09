import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonDestructive } from "@/blocks/button/b-button-7";

const meta: Meta<typeof ButtonDestructive> = {
  title: "Blocks/Button/ButtonDestructive",
  component: ButtonDestructive,
};

export default meta;
type Story = StoryObj<typeof ButtonDestructive>;

export const Default: Story = {};
