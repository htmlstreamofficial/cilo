import type { Meta, StoryObj } from "@storybook/react-vite";

import { SpinnerInputGroup } from "@/blocks/spinner/b-spinner-6";

const meta: Meta<typeof SpinnerInputGroup> = {
  title: "Blocks/Spinner/SpinnerInputGroup",
  component: SpinnerInputGroup,
};

export default meta;
type Story = StoryObj<typeof SpinnerInputGroup>;

export const Default: Story = {};
