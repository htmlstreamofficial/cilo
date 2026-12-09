import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmptyAvatar } from "@/blocks/empty/b-empty-4";

const meta: Meta<typeof EmptyAvatar> = {
  title: "Blocks/Empty/EmptyAvatar",
  component: EmptyAvatar,
};

export default meta;
type Story = StoryObj<typeof EmptyAvatar>;

export const Default: Story = {};
