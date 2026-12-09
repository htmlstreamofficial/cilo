import type { Meta, StoryObj } from "@storybook/react-vite";

import { OnTheLineButton } from "@/blocks/button/b-button-17";

const meta: Meta<typeof OnTheLineButton> = {
  title: "Blocks/Button/OnTheLineButton",
  component: OnTheLineButton,
};

export default meta;
type Story = StoryObj<typeof OnTheLineButton>;

export const Default: Story = {};
