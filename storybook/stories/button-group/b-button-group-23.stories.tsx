import type { Meta, StoryObj } from "@storybook/react-vite";

import { NightSettingsSteppers } from "@/blocks/button-group/b-button-group-23";

const meta: Meta<typeof NightSettingsSteppers> = {
  title: "Blocks/ButtonGroup/NightSettingsSteppers",
  component: NightSettingsSteppers,
};

export default meta;
type Story = StoryObj<typeof NightSettingsSteppers>;

export const Default: Story = {};
