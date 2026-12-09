import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkeletonForm } from "@/blocks/skeleton/b-skeleton-5";

const meta: Meta<typeof SkeletonForm> = {
  title: "Blocks/Skeleton/SkeletonForm",
  component: SkeletonForm,
};

export default meta;
type Story = StoryObj<typeof SkeletonForm>;

export const Default: Story = {};
