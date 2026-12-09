import type { Meta, StoryObj } from "@storybook/react-vite";

import { FailedAttachment } from "@/blocks/attachment/b-attachment-10";

const meta: Meta<typeof FailedAttachment> = {
  title: "Blocks/Attachment/FailedAttachment",
  component: FailedAttachment,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FailedAttachment>;

export const Default: Story = {};
