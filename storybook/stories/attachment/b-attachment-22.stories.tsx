import type { Meta, StoryObj } from "@storybook/react-vite";

import { FolderAttachment } from "@/blocks/attachment/b-attachment-22";

const meta: Meta<typeof FolderAttachment> = {
  title: "Blocks/Attachment/FolderAttachment",
  component: FolderAttachment,
};

export default meta;
type Story = StoryObj<typeof FolderAttachment>;

export const Default: Story = {};
