import type { Meta, StoryObj } from "@storybook/react-vite";

import { MediaPanelCollapsible } from "@/blocks/collapsible/b-collapsible-10";

const meta: Meta<typeof MediaPanelCollapsible> = {
  title: "Blocks/Collapsible/MediaPanelCollapsible",
  component: MediaPanelCollapsible,
};

export default meta;
type Story = StoryObj<typeof MediaPanelCollapsible>;

export const Default: Story = {};
