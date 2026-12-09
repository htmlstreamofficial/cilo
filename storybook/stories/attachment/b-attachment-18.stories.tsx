import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropZoneAttachment } from "@/blocks/attachment/b-attachment-18";

const meta: Meta<typeof DropZoneAttachment> = {
  title: "Blocks/Attachment/DropZoneAttachment",
  component: DropZoneAttachment,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DropZoneAttachment>;

export const Default: Story = {};
