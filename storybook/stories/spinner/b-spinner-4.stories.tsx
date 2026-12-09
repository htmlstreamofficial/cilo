import type { Meta, StoryObj } from "@storybook/react-vite";

import { SpinnerButton } from "@/blocks/spinner/b-spinner-4";

const meta: Meta<typeof SpinnerButton> = {
  title: "Blocks/Spinner/SpinnerButton",
  component: SpinnerButton,
};

export default meta;
type Story = StoryObj<typeof SpinnerButton>;

export const Default: Story = {};
