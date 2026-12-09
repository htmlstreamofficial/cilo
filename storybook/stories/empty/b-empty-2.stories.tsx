import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmptyOutline } from "@/blocks/empty/b-empty-2";

const meta: Meta<typeof EmptyOutline> = {
  title: "Blocks/Empty/EmptyOutline",
  component: EmptyOutline,
};

export default meta;
type Story = StoryObj<typeof EmptyOutline>;

export const Default: Story = {};
