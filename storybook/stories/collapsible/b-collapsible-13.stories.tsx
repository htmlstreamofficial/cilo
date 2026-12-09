import type { Meta, StoryObj } from "@storybook/react-vite";

import { LoadOnOpenCollapsible } from "@/blocks/collapsible/b-collapsible-13";

const meta: Meta<typeof LoadOnOpenCollapsible> = {
  title: "Blocks/Collapsible/LoadOnOpenCollapsible",
  component: LoadOnOpenCollapsible,
};

export default meta;
type Story = StoryObj<typeof LoadOnOpenCollapsible>;

export const Default: Story = {};
