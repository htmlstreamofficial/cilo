import type { Meta, StoryObj } from "@storybook/react-vite";

import { DependentChooserDialog } from "@/blocks/dialog/b-dialog-13";

const meta: Meta<typeof DependentChooserDialog> = {
  title: "Blocks/Dialog/DependentChooserDialog",
  component: DependentChooserDialog,
};

export default meta;
type Story = StoryObj<typeof DependentChooserDialog>;

export const Default: Story = {};
