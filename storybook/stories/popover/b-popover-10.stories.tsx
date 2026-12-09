import type { Meta, StoryObj } from "@storybook/react-vite";

import { FacetedFilterPopover } from "@/blocks/popover/b-popover-10";

const meta: Meta<typeof FacetedFilterPopover> = {
  title: "Blocks/Popover/FacetedFilterPopover",
  component: FacetedFilterPopover,
};

export default meta;
type Story = StoryObj<typeof FacetedFilterPopover>;

export const Default: Story = {};
