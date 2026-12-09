import type { Meta, StoryObj } from "@storybook/react-vite";

import { HangUpButton } from "@/blocks/button/b-button-18";

const meta: Meta<typeof HangUpButton> = {
  title: "Blocks/Button/HangUpButton",
  component: HangUpButton,
};

export default meta;
type Story = StoryObj<typeof HangUpButton>;

export const Default: Story = {};
