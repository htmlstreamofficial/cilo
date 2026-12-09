import type { Meta, StoryObj } from "@storybook/react-vite";

import { TruncatedAttachment } from "@/blocks/attachment/b-attachment-16";

const meta: Meta<typeof TruncatedAttachment> = {
  title: "Blocks/Attachment/TruncatedAttachment",
  component: TruncatedAttachment,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TruncatedAttachment>;

export const Default: Story = {};
