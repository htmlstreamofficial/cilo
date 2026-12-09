import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmptyDemo } from "@/blocks/empty/b-empty-1";

const meta: Meta<typeof EmptyDemo> = {
  title: "Blocks/Empty/EmptyDemo",
  component: EmptyDemo,
};

export default meta;
type Story = StoryObj<typeof EmptyDemo>;

export const Default: Story = {};
