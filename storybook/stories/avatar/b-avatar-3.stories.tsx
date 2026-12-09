import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarWithBadge } from "@/blocks/avatar/b-avatar-3";

const meta: Meta<typeof AvatarWithBadge> = {
  title: "Blocks/Avatar/AvatarWithBadge",
  component: AvatarWithBadge,
};

export default meta;
type Story = StoryObj<typeof AvatarWithBadge>;

export const Default: Story = {};
