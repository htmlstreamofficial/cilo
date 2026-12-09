import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonLink } from "@/blocks/button/b-button-8";

const meta: Meta<typeof ButtonLink> = {
  title: "Blocks/Button/ButtonLink",
  component: ButtonLink,
};

export default meta;
type Story = StoryObj<typeof ButtonLink>;

export const Default: Story = {};
