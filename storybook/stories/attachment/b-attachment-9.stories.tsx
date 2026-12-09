import type { Meta, StoryObj } from "@storybook/react-vite";

import { UploadingAttachment } from "@/blocks/attachment/b-attachment-9";

const meta: Meta<typeof UploadingAttachment> = {
  title: "Blocks/Attachment/UploadingAttachment",
  component: UploadingAttachment,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof UploadingAttachment>;

export const Default: Story = {};
