import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarSizeExample } from "@/blocks/avatar/b-avatar-8";

const meta: Meta<typeof AvatarSizeExample> = {
  title: "Blocks/Avatar/AvatarSizeExample",
  component: AvatarSizeExample,
};

export default meta;
type Story = StoryObj<typeof AvatarSizeExample>;

export const Default: Story = {};
