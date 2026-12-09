import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarGroupExample } from "@/blocks/avatar/b-avatar-5";

const meta: Meta<typeof AvatarGroupExample> = {
  title: "Blocks/Avatar/AvatarGroupExample",
  component: AvatarGroupExample,
};

export default meta;
type Story = StoryObj<typeof AvatarGroupExample>;

export const Default: Story = {};
