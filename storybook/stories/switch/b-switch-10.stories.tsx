import type { Meta, StoryObj } from "@storybook/react-vite";

import { LockedSettingReason } from "@/blocks/switch/b-switch-10";

const meta: Meta<typeof LockedSettingReason> = {
  title: "Blocks/Switch/LockedSettingReason",
  component: LockedSettingReason,
};

export default meta;
type Story = StoryObj<typeof LockedSettingReason>;

export const Default: Story = {};
