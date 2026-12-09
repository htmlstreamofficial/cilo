import type { Meta, StoryObj } from "@storybook/react-vite";

import { LinkButton } from "@/blocks/button/b-button-13";

const meta: Meta<typeof LinkButton> = {
  title: "Blocks/Button/LinkButton",
  component: LinkButton,
};

export default meta;
type Story = StoryObj<typeof LinkButton>;

export const Default: Story = {};
