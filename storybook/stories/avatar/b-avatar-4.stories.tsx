import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarBadgeIconExample } from "@/blocks/avatar/b-avatar-4";

const meta: Meta<typeof AvatarBadgeIconExample> = {
  title: "Blocks/Avatar/AvatarBadgeIconExample",
  component: AvatarBadgeIconExample,
};

export default meta;
type Story = StoryObj<typeof AvatarBadgeIconExample>;

export const Default: Story = {};
