import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkeletonCard } from "@/blocks/skeleton/b-skeleton-3";

const meta: Meta<typeof SkeletonCard> = {
  title: "Blocks/Skeleton/SkeletonCard",
  component: SkeletonCard,
};

export default meta;
type Story = StoryObj<typeof SkeletonCard>;

export const Default: Story = {};
