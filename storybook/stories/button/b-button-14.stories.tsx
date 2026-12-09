import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonInvalidStates } from "@/blocks/button/b-button-14";

const meta: Meta<typeof ButtonInvalidStates> = {
  title: "Blocks/Button/ButtonInvalidStates",
  component: ButtonInvalidStates,
};

export default meta;
type Story = StoryObj<typeof ButtonInvalidStates>;

export const Default: Story = {};
