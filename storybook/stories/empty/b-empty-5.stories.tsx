import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmptyAvatarGroup } from "@/blocks/empty/b-empty-5";

const meta: Meta<typeof EmptyAvatarGroup> = {
  title: "Blocks/Empty/EmptyAvatarGroup",
  component: EmptyAvatarGroup,
};

export default meta;
type Story = StoryObj<typeof EmptyAvatarGroup>;

export const Default: Story = {};
