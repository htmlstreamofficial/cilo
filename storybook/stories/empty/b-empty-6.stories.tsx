import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmptyInputGroup } from "@/blocks/empty/b-empty-6";

const meta: Meta<typeof EmptyInputGroup> = {
  title: "Blocks/Empty/EmptyInputGroup",
  component: EmptyInputGroup,
};

export default meta;
type Story = StoryObj<typeof EmptyInputGroup>;

export const Default: Story = {};
