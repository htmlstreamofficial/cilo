import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToolbarHintGroup } from "@/blocks/tooltip/b-tooltip-12";

const meta: Meta<typeof ToolbarHintGroup> = {
  title: "Blocks/Tooltip/ToolbarHintGroup",
  component: ToolbarHintGroup,
};

export default meta;
type Story = StoryObj<typeof ToolbarHintGroup>;

export const Default: Story = {};
