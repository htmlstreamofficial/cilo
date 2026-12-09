import type { Meta, StoryObj } from "@storybook/react-vite";

import { FolderMoved } from "@/blocks/empty/b-empty-17";

const meta: Meta<typeof FolderMoved> = {
  title: "Blocks/Empty/FolderMoved",
  component: FolderMoved,
};

export default meta;
type Story = StoryObj<typeof FolderMoved>;

export const Default: Story = {};
