import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonSecondary } from "@/blocks/button/b-button-5";

const meta: Meta<typeof ButtonSecondary> = {
  title: "Blocks/Button/ButtonSecondary",
  component: ButtonSecondary,
};

export default meta;
type Story = StoryObj<typeof ButtonSecondary>;

export const Default: Story = {};
