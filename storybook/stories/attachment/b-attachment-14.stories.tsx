import type { Meta, StoryObj } from "@storybook/react-vite";

import { ImageAttachmentStrip } from "@/blocks/attachment/b-attachment-14";

const meta: Meta<typeof ImageAttachmentStrip> = {
  title: "Blocks/Attachment/ImageAttachmentStrip",
  component: ImageAttachmentStrip,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ImageAttachmentStrip>;

export const Default: Story = {};
