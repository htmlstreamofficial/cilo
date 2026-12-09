import type { Meta, StoryObj } from "@storybook/react-vite";

import { AttachmentSizes } from "@/blocks/attachment/b-attachment-4";

const meta: Meta<typeof AttachmentSizes> = {
  title: "Blocks/Attachment/AttachmentSizes",
  component: AttachmentSizes,
};

export default meta;
type Story = StoryObj<typeof AttachmentSizes>;

export const Default: Story = {};
