import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectableAttachments } from "@/blocks/attachment/b-attachment-21";

const meta: Meta<typeof SelectableAttachments> = {
  title: "Blocks/Attachment/SelectableAttachments",
  component: SelectableAttachments,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SelectableAttachments>;

export const Default: Story = {};
