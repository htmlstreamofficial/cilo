import type { Meta, StoryObj } from "@storybook/react-vite";

import { SavedSettingRetry } from "@/blocks/switch/b-switch-8";

const meta: Meta<typeof SavedSettingRetry> = {
  title: "Blocks/Switch/SavedSettingRetry",
  component: SavedSettingRetry,
};

export default meta;
type Story = StoryObj<typeof SavedSettingRetry>;

export const Default: Story = {};
