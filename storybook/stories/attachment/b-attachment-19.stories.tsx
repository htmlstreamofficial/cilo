import type { Meta, StoryObj } from "@storybook/react-vite";

import { ImageAttachmentStates } from "@/blocks/attachment/b-attachment-19";

const meta: Meta<typeof ImageAttachmentStates> = {
  title: "Blocks/Attachment/ImageAttachmentStates",
  component: ImageAttachmentStates,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ImageAttachmentStates>;

export const Default: Story = {};
