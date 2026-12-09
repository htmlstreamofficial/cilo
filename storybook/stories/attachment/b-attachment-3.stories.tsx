import type { Meta, StoryObj } from "@storybook/react-vite";

import { AttachmentStates } from "@/blocks/attachment/b-attachment-3";

const meta: Meta<typeof AttachmentStates> = {
  title: "Blocks/Attachment/AttachmentStates",
  component: AttachmentStates,
};

export default meta;
type Story = StoryObj<typeof AttachmentStates>;

export const Default: Story = {};
