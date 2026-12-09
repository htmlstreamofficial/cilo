import type { Meta, StoryObj } from "@storybook/react-vite";

import { SpinnerBadge } from "@/blocks/spinner/b-spinner-5";

const meta: Meta<typeof SpinnerBadge> = {
  title: "Blocks/Spinner/SpinnerBadge",
  component: SpinnerBadge,
};

export default meta;
type Story = StoryObj<typeof SpinnerBadge>;

export const Default: Story = {};
