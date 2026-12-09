import type { Meta, StoryObj } from "@storybook/react-vite";

import { KnownHeaderEmptyResult } from "@/blocks/skeleton/b-skeleton-10";

const meta: Meta<typeof KnownHeaderEmptyResult> = {
  title: "Blocks/Skeleton/KnownHeaderEmptyResult",
  component: KnownHeaderEmptyResult,
};

export default meta;
type Story = StoryObj<typeof KnownHeaderEmptyResult>;

export const Default: Story = {};
