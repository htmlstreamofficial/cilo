import type { Meta, StoryObj } from "@storybook/react-vite";

import { CollapsibleSettings } from "@/blocks/collapsible/b-collapsible-3";

const meta: Meta<typeof CollapsibleSettings> = {
  title: "Blocks/Collapsible/CollapsibleSettings",
  component: CollapsibleSettings,
};

export default meta;
type Story = StoryObj<typeof CollapsibleSettings>;

export const Default: Story = {};
