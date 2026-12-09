import type { Meta, StoryObj } from "@storybook/react-vite";

import { HintFollowsAction } from "@/blocks/tooltip/b-tooltip-16";

const meta: Meta<typeof HintFollowsAction> = {
  title: "Blocks/Tooltip/HintFollowsAction",
  component: HintFollowsAction,
};

export default meta;
type Story = StoryObj<typeof HintFollowsAction>;

export const Default: Story = {};
