import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroupPermissions } from "@/blocks/toggle-group/b-toggle-group-13";

const meta: Meta<typeof ToggleGroupPermissions> = {
  title: "Blocks/ToggleGroup/ToggleGroupPermissions",
  component: ToggleGroupPermissions,
};

export default meta;
type Story = StoryObj<typeof ToggleGroupPermissions>;

export const Default: Story = {};
