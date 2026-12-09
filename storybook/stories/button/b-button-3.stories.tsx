import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonDefault } from "@/blocks/button/b-button-3";

const meta: Meta<typeof ButtonDefault> = {
  title: "Blocks/Button/ButtonDefault",
  component: ButtonDefault,
};

export default meta;
type Story = StoryObj<typeof ButtonDefault>;

export const Default: Story = {};
