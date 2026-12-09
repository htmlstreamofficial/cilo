import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupOutlineWithIcons } from "@/blocks/toggle-group/b-toggle-group-8";

const meta: Meta<typeof ToggleGroupOutlineWithIcons> = {
  title: "Blocks/ToggleGroup/ToggleGroupOutlineWithIcons",
  component: ToggleGroupOutlineWithIcons,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupOutlineWithIcons>;

export const Default: Story = {};
