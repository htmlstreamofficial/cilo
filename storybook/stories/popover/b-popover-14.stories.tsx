import type { Meta, StoryObj } from "@storybook/react-vite";

import { KeptDraftPopover } from "@/blocks/popover/b-popover-14";

const meta: Meta<typeof KeptDraftPopover> = {
  title: "Blocks/Popover/KeptDraftPopover",
  component: KeptDraftPopover,
};

export default meta;
type Story = StoryObj<typeof KeptDraftPopover>;

export const Default: Story = {};
