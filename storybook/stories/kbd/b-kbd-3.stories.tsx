import type { Meta, StoryObj } from "@storybook/react-vite";

import { KbdButton } from "@/blocks/kbd/b-kbd-3";

const meta: Meta<typeof KbdButton> = {
  title: "Blocks/Kbd/KbdButton",
  component: KbdButton,
};

export default meta;
type Story = StoryObj<typeof KbdButton>;

export const Default: Story = {};
