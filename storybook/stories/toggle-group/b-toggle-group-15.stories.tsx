import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupLockedTool } from "@/blocks/toggle-group/b-toggle-group-15";

const meta: Meta<typeof ToggleGroupLockedTool> = {
  title: "Blocks/ToggleGroup/ToggleGroupLockedTool",
  component: ToggleGroupLockedTool,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupLockedTool>;

export const Default: Story = {};
