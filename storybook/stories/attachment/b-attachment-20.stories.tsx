import type { Meta, StoryObj } from "@storybook/react-vite";

import { AttachmentField } from "@/blocks/attachment/b-attachment-20";

const meta: Meta<typeof AttachmentField> = {
  title: "Blocks/Attachment/AttachmentField",
  component: AttachmentField,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AttachmentField>;

export const Default: Story = {};
