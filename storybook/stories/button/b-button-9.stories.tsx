import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonIcon } from "@/blocks/button/b-button-9";

const meta: Meta<typeof ButtonIcon> = {
  title: "Blocks/Button/ButtonIcon",
  component: ButtonIcon,
};

export default meta;
type Story = StoryObj<typeof ButtonIcon>;

export const Default: Story = {};
