import type { Meta, StoryObj } from "@storybook/react-vite";

import { SaveWithOutcomeButton } from "@/blocks/button/b-button-21";

const meta: Meta<typeof SaveWithOutcomeButton> = {
  title: "Blocks/Button/SaveWithOutcomeButton",
  component: SaveWithOutcomeButton,
};

export default meta;
type Story = StoryObj<typeof SaveWithOutcomeButton>;

export const Default: Story = {};
