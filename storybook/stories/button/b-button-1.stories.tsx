import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonDemo } from "@/blocks/button/b-button-1";

const meta: Meta<typeof ButtonDemo> = {
  title: "Blocks/Button/ButtonDemo",
  component: ButtonDemo,
};

export default meta;
type Story = StoryObj<typeof ButtonDemo>;

export const Default: Story = {};
