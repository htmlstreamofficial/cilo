import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmptyNoMatch } from "@/blocks/empty/b-empty-7";

const meta: Meta<typeof EmptyNoMatch> = {
  title: "Blocks/Empty/EmptyNoMatch",
  component: EmptyNoMatch,
};

export default meta;
type Story = StoryObj<typeof EmptyNoMatch>;

export const Default: Story = {};
