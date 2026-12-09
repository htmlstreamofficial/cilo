import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvatarDropdown } from "@/blocks/avatar/b-avatar-9";

const meta: Meta<typeof AvatarDropdown> = {
  title: "Blocks/Avatar/AvatarDropdown",
  component: AvatarDropdown,
};

export default meta;
type Story = StoryObj<typeof AvatarDropdown>;

export const Default: Story = {};
