import type { Meta, StoryObj } from "@storybook/react-vite";

import { ListeningButton } from "@/blocks/button/b-button-20";

const meta: Meta<typeof ListeningButton> = {
  title: "Blocks/Button/ListeningButton",
  component: ListeningButton,
};

export default meta;
type Story = StoryObj<typeof ListeningButton>;

export const Default: Story = {};
