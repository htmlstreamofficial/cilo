import type { Meta, StoryObj } from "@storybook/react-vite";

import { ExportPopover } from "@/blocks/popover/b-popover-8";

const meta: Meta<typeof ExportPopover> = {
  title: "Blocks/Popover/ExportPopover",
  component: ExportPopover,
};

export default meta;
type Story = StoryObj<typeof ExportPopover>;

export const Default: Story = {};
