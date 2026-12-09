import type { Meta, StoryObj } from "@storybook/react-vite";

import { PreviewAttachment } from "@/blocks/attachment/b-attachment-13";

const meta: Meta<typeof PreviewAttachment> = {
  title: "Blocks/Attachment/PreviewAttachment",
  component: PreviewAttachment,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PreviewAttachment>;

export const Default: Story = {};
