import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonAsLink } from "@/blocks/button/b-button-15";

const meta: Meta<typeof ButtonAsLink> = {
  title: "Blocks/Button/ButtonAsLink",
  component: ButtonAsLink,
};

export default meta;
type Story = StoryObj<typeof ButtonAsLink>;

export const Default: Story = {};
