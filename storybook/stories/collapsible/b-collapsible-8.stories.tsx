import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContinuedListCollapsible } from "@/blocks/collapsible/b-collapsible-8";

const meta: Meta<typeof ContinuedListCollapsible> = {
  title: "Blocks/Collapsible/ContinuedListCollapsible",
  component: ContinuedListCollapsible,
};

export default meta;
type Story = StoryObj<typeof ContinuedListCollapsible>;

export const Default: Story = {};
