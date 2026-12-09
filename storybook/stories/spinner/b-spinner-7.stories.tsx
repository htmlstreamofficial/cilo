import type { Meta, StoryObj } from "@storybook/react-vite";

import { SpinnerEmpty } from "@/blocks/spinner/b-spinner-7";

const meta: Meta<typeof SpinnerEmpty> = {
  title: "Blocks/Spinner/SpinnerEmpty",
  component: SpinnerEmpty,
};

export default meta;
type Story = StoryObj<typeof SpinnerEmpty>;

export const Default: Story = {};
