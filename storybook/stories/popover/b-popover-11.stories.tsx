import type { Meta, StoryObj } from "@storybook/react-vite";

import { ImageHotspotsPopover } from "@/blocks/popover/b-popover-11";

const meta: Meta<typeof ImageHotspotsPopover> = {
  title: "Blocks/Popover/ImageHotspotsPopover",
  component: ImageHotspotsPopover,
};

export default meta;
type Story = StoryObj<typeof ImageHotspotsPopover>;

export const Default: Story = {};
