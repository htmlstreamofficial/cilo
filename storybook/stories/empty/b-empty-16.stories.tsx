import type { Meta, StoryObj } from "@storybook/react-vite";

import { FileInTheBin } from "@/blocks/empty/b-empty-16";

const meta: Meta<typeof FileInTheBin> = {
  title: "Blocks/Empty/FileInTheBin",
  component: FileInTheBin,
};

export default meta;
type Story = StoryObj<typeof FileInTheBin>;

export const Default: Story = {};
