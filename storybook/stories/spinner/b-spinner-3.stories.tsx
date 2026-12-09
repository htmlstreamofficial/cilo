import type { Meta, StoryObj } from "@storybook/react-vite";

import { SpinnerSize } from "@/blocks/spinner/b-spinner-3";

const meta: Meta<typeof SpinnerSize> = {
  title: "Blocks/Spinner/SpinnerSize",
  component: SpinnerSize,
};

export default meta;
type Story = StoryObj<typeof SpinnerSize>;

export const Default: Story = {};
