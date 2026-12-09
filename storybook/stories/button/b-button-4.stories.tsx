import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonOutline } from "@/blocks/button/b-button-4";

const meta: Meta<typeof ButtonOutline> = {
  title: "Blocks/Button/ButtonOutline",
  component: ButtonOutline,
};

export default meta;
type Story = StoryObj<typeof ButtonOutline>;

export const Default: Story = {};
