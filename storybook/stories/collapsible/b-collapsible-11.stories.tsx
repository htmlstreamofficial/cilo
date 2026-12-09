import type { Meta, StoryObj } from "@storybook/react-vite";

import { RevealOnLinkCollapsible } from "@/blocks/collapsible/b-collapsible-11";

const meta: Meta<typeof RevealOnLinkCollapsible> = {
  title: "Blocks/Collapsible/RevealOnLinkCollapsible",
  component: RevealOnLinkCollapsible,
};

export default meta;
type Story = StoryObj<typeof RevealOnLinkCollapsible>;

export const Default: Story = {};
