import type { Meta, StoryObj } from "@storybook/react-vite";

import { ApplyPreferencesDialog } from "@/blocks/dialog/b-dialog-10";

const meta: Meta<typeof ApplyPreferencesDialog> = {
  title: "Blocks/Dialog/ApplyPreferencesDialog",
  component: ApplyPreferencesDialog,
};

export default meta;
type Story = StoryObj<typeof ApplyPreferencesDialog>;

export const Default: Story = {};
