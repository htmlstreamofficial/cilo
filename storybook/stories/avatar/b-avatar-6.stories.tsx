import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarGroupCountExample } from "@/blocks/avatar/b-avatar-6";

const meta: Meta<typeof AvatarGroupCountExample> = {
  title: "Blocks/Avatar/AvatarGroupCountExample",
  component: AvatarGroupCountExample,
};

export default meta;
type Story = StoryObj<typeof AvatarGroupCountExample>;

export const Default: Story = {};
