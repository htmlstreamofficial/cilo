import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonSpinner } from "@/blocks/button/b-button-12";

const meta: Meta<typeof ButtonSpinner> = {
  title: "Blocks/Button/ButtonSpinner",
  component: ButtonSpinner,
};

export default meta;
type Story = StoryObj<typeof ButtonSpinner>;

export const Default: Story = {};
