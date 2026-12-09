import type { Meta, StoryObj } from "@storybook/react-vite";

import { NoticeBubbles } from "@/blocks/bubble/b-bubble-19";

const meta: Meta<typeof NoticeBubbles> = {
  title: "Blocks/Bubble/NoticeBubbles",
  component: NoticeBubbles,
};

export default meta;
type Story = StoryObj<typeof NoticeBubbles>;

export const Default: Story = {};
