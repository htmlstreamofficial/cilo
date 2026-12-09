import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonSizes } from "@/blocks/button/b-button-2";

const meta: Meta<typeof ButtonSizes> = {
  title: "Blocks/Button/ButtonSizes",
  component: ButtonSizes,
};

export default meta;
type Story = StoryObj<typeof ButtonSizes>;

export const Default: Story = {};
