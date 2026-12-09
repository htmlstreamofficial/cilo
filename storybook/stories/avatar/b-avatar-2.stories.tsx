import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarBasic } from "@/blocks/avatar/b-avatar-2";

const meta: Meta<typeof AvatarBasic> = {
  title: "Blocks/Avatar/AvatarBasic",
  component: AvatarBasic,
};

export default meta;
type Story = StoryObj<typeof AvatarBasic>;

export const Default: Story = {};
