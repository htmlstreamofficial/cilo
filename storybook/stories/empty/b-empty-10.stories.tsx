import type { Meta, StoryObj } from "@storybook/react-vite";

import { CouldntLoadEmpty } from "@/blocks/empty/b-empty-10";

const meta: Meta<typeof CouldntLoadEmpty> = {
  title: "Blocks/Empty/CouldntLoadEmpty",
  component: CouldntLoadEmpty,
};

export default meta;
type Story = StoryObj<typeof CouldntLoadEmpty>;

export const Default: Story = {};
