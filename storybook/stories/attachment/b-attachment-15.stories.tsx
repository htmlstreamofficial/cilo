import type { Meta, StoryObj } from "@storybook/react-vite";

import { FileKindAttachments } from "@/blocks/attachment/b-attachment-15";

const meta: Meta<typeof FileKindAttachments> = {
  title: "Blocks/Attachment/FileKindAttachments",
  component: FileKindAttachments,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FileKindAttachments>;

export const Default: Story = {};
