import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResponsiveAvatarGroup } from "@/blocks/avatar/b-avatar-15";

const meta: Meta<typeof ResponsiveAvatarGroup> = {
  title: "Blocks/Avatar/ResponsiveAvatarGroup",
  component: ResponsiveAvatarGroup,
};

export default meta;
type Story = StoryObj<typeof ResponsiveAvatarGroup>;

export const Default: Story = {};
