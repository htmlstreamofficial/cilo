import type { Meta, StoryObj } from "@storybook/react-vite";

import { RoundedButtons } from "@/blocks/button/b-button-11";

const meta: Meta<typeof RoundedButtons> = {
  title: "Blocks/Button/RoundedButtons",
  component: RoundedButtons,
};

export default meta;
type Story = StoryObj<typeof RoundedButtons>;

export const Default: Story = {};
