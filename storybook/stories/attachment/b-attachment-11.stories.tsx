import type { Meta, StoryObj } from "@storybook/react-vite";

import { RemovableAttachments } from "@/blocks/attachment/b-attachment-11";

const meta: Meta<typeof RemovableAttachments> = {
  title: "Blocks/Attachment/RemovableAttachments",
  component: RemovableAttachments,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RemovableAttachments>;

export const Default: Story = {};
