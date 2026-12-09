import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuietMotionStatus } from "@/blocks/spinner/b-spinner-10";

const meta: Meta<typeof QuietMotionStatus> = {
  title: "Blocks/Spinner/QuietMotionStatus",
  component: QuietMotionStatus,
};

export default meta;
type Story = StoryObj<typeof QuietMotionStatus>;

export const Default: Story = {};
