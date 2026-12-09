import type { Meta, StoryObj } from "@storybook/react-vite";

import { NoteDraftCollapsible } from "@/blocks/collapsible/b-collapsible-12";

const meta: Meta<typeof NoteDraftCollapsible> = {
  title: "Blocks/Collapsible/NoteDraftCollapsible",
  component: NoteDraftCollapsible,
};

export default meta;
type Story = StoryObj<typeof NoteDraftCollapsible>;

export const Default: Story = {};
