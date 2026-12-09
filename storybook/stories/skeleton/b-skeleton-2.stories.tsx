import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkeletonAvatar } from "@/blocks/skeleton/b-skeleton-2";

const meta: Meta<typeof SkeletonAvatar> = {
  title: "Blocks/Skeleton/SkeletonAvatar",
  component: SkeletonAvatar,
};

export default meta;
type Story = StoryObj<typeof SkeletonAvatar>;

export const Default: Story = {};
