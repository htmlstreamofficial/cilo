import type { Meta, StoryObj } from "@storybook/react-vite";

import { AttachmentTriggerDemo } from "@/blocks/attachment/b-attachment-6";

const meta: Meta<typeof AttachmentTriggerDemo> = {
  title: "Blocks/Attachment/AttachmentTriggerDemo",
  component: AttachmentTriggerDemo,
};

export default meta;
type Story = StoryObj<typeof AttachmentTriggerDemo>;

export const Default: Story = {};
