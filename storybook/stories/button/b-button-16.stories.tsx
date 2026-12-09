import type { Meta, StoryObj } from "@storybook/react-vite";

import { CopyButton } from "@/blocks/button/b-button-16";

const meta: Meta<typeof CopyButton> = {
  title: "Blocks/Button/CopyButton",
  component: CopyButton,
};

export default meta;
type Story = StoryObj<typeof CopyButton>;

export const Default: Story = {};
