import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarDemo } from "@/blocks/avatar/b-avatar-1";

const meta: Meta<typeof AvatarDemo> = {
  title: "Blocks/Avatar/AvatarDemo",
  component: AvatarDemo,
};

export default meta;
type Story = StoryObj<typeof AvatarDemo>;

export const Default: Story = {};
