import type { Meta, StoryObj } from "@storybook/react-vite";

import { CompactPanelEmpty } from "@/blocks/empty/b-empty-13";

const meta: Meta<typeof CompactPanelEmpty> = {
  title: "Blocks/Empty/CompactPanelEmpty",
  component: CompactPanelEmpty,
};

export default meta;
type Story = StoryObj<typeof CompactPanelEmpty>;

export const Default: Story = {};
