import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProcessingAttachment } from "@/blocks/attachment/b-attachment-17";

const meta: Meta<typeof ProcessingAttachment> = {
  title: "Blocks/Attachment/ProcessingAttachment",
  component: ProcessingAttachment,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ProcessingAttachment>;

export const Default: Story = {};
