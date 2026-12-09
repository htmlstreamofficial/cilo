import type { Meta, StoryObj } from "@storybook/react-vite";

import { AttachmentGroupDemo } from "@/blocks/attachment/b-attachment-5";

const meta: Meta<typeof AttachmentGroupDemo> = {
  title: "Blocks/Attachment/AttachmentGroupDemo",
  component: AttachmentGroupDemo,
};

export default meta;
type Story = StoryObj<typeof AttachmentGroupDemo>;

export const Default: Story = {};
