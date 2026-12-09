import type { Meta, StoryObj } from "@storybook/react-vite";

import { SpinnerDemo } from "@/blocks/spinner/b-spinner-1";

const meta: Meta<typeof SpinnerDemo> = {
  title: "Blocks/Spinner/SpinnerDemo",
  component: SpinnerDemo,
};

export default meta;
type Story = StoryObj<typeof SpinnerDemo>;

export const Default: Story = {};
