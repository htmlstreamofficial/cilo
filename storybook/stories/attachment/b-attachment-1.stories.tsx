import type { Meta, StoryObj } from "@storybook/react-vite";

import { AttachmentDemo } from "@/blocks/attachment/b-attachment-1";

const meta: Meta<typeof AttachmentDemo> = {
  title: "Blocks/Attachment/AttachmentDemo",
  component: AttachmentDemo,
};

export default meta;
type Story = StoryObj<typeof AttachmentDemo>;

export const Default: Story = {};
