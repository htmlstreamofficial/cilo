import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGhost } from "@/blocks/button/b-button-6";

const meta: Meta<typeof ButtonGhost> = {
  title: "Blocks/Button/ButtonGhost",
  component: ButtonGhost,
};

export default meta;
type Story = StoryObj<typeof ButtonGhost>;

export const Default: Story = {};
