import type { Meta, StoryObj } from "@storybook/react-vite";

import { ShareLinkPopover } from "@/blocks/popover/b-popover-16";

const meta: Meta<typeof ShareLinkPopover> = {
  title: "Blocks/Popover/ShareLinkPopover",
  component: ShareLinkPopover,
};

export default meta;
type Story = StoryObj<typeof ShareLinkPopover>;

export const Default: Story = {};
