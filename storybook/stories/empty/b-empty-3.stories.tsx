import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmptyBackground } from "@/blocks/empty/b-empty-3";

const meta: Meta<typeof EmptyBackground> = {
  title: "Blocks/Empty/EmptyBackground",
  component: EmptyBackground,
};

export default meta;
type Story = StoryObj<typeof EmptyBackground>;

export const Default: Story = {};
