import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkeletonDemo } from "@/blocks/skeleton/b-skeleton-1";

const meta: Meta<typeof SkeletonDemo> = {
  title: "Blocks/Skeleton/SkeletonDemo",
  component: SkeletonDemo,
};

export default meta;
type Story = StoryObj<typeof SkeletonDemo>;

export const Default: Story = {};
