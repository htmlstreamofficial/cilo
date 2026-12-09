import type { Meta, StoryObj } from "@storybook/react-vite";

import { SentButton } from "@/blocks/button/b-button-19";

const meta: Meta<typeof SentButton> = {
  title: "Blocks/Button/SentButton",
  component: SentButton,
};

export default meta;
type Story = StoryObj<typeof SentButton>;

export const Default: Story = {};
