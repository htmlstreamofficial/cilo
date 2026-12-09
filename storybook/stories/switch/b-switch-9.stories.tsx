import type { Meta, StoryObj } from "@storybook/react-vite";

import { SettingValueLoading } from "@/blocks/switch/b-switch-9";

const meta: Meta<typeof SettingValueLoading> = {
  title: "Blocks/Switch/SettingValueLoading",
  component: SettingValueLoading,
};

export default meta;
type Story = StoryObj<typeof SettingValueLoading>;

export const Default: Story = {};
