import type { Meta, StoryObj } from "@storybook/react-vite";

import { AttachmentImage } from "@/blocks/attachment/b-attachment-2";

const meta: Meta<typeof AttachmentImage> = {
  title: "Blocks/Attachment/AttachmentImage",
  component: AttachmentImage,
};

export default meta;
type Story = StoryObj<typeof AttachmentImage>;

export const Default: Story = {};
