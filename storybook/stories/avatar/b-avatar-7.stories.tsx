import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarGroupCountIconExample } from "@/blocks/avatar/b-avatar-7";

const meta: Meta<typeof AvatarGroupCountIconExample> = {
  title: "Blocks/Avatar/AvatarGroupCountIconExample",
  component: AvatarGroupCountIconExample,
};

export default meta;
type Story = StoryObj<typeof AvatarGroupCountIconExample>;

export const Default: Story = {};
