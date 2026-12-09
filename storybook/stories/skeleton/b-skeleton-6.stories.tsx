import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkeletonTable } from "@/blocks/skeleton/b-skeleton-6";

const meta: Meta<typeof SkeletonTable> = {
  title: "Blocks/Skeleton/SkeletonTable",
  component: SkeletonTable,
};

export default meta;
type Story = StoryObj<typeof SkeletonTable>;

export const Default: Story = {};
