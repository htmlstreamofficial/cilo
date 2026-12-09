import type { Meta, StoryObj } from "@storybook/react-vite";

import { MarkerUnread } from "@/blocks/marker/b-marker-12";

const meta: Meta<typeof MarkerUnread> = {
  title: "Blocks/Marker/MarkerUnread",
  component: MarkerUnread,
};

export default meta;
type Story = StoryObj<typeof MarkerUnread>;

export const Default: Story = {};
