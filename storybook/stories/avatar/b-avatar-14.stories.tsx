import type { Meta, StoryObj } from "@storybook/react-vite";

import { FallbackAvatars } from "@/blocks/avatar/b-avatar-14";

const meta: Meta<typeof FallbackAvatars> = {
  title: "Blocks/Avatar/FallbackAvatars",
  component: FallbackAvatars,
};

export default meta;
type Story = StoryObj<typeof FallbackAvatars>;

export const Default: Story = {};
