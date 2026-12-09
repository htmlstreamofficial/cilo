import type { Meta, StoryObj } from "@storybook/react-vite";

import { HeadingToolCollapsible } from "@/blocks/collapsible/b-collapsible-9";

const meta: Meta<typeof HeadingToolCollapsible> = {
  title: "Blocks/Collapsible/HeadingToolCollapsible",
  component: HeadingToolCollapsible,
};

export default meta;
type Story = StoryObj<typeof HeadingToolCollapsible>;

export const Default: Story = {};
