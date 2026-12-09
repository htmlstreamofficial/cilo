import type { Meta, StoryObj } from "@storybook/react-vite";

import { PermissionGatedSetting } from "@/blocks/switch/b-switch-12";

const meta: Meta<typeof PermissionGatedSetting> = {
  title: "Blocks/Switch/PermissionGatedSetting",
  component: PermissionGatedSetting,
};

export default meta;
type Story = StoryObj<typeof PermissionGatedSetting>;

export const Default: Story = {};
