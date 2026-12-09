import type { Meta, StoryObj } from "@storybook/react-vite";

import { TooltipLongContent } from "@/blocks/tooltip/b-tooltip-6";

const meta: Meta<typeof TooltipLongContent> = {
  title: "Blocks/Tooltip/TooltipLongContent",
  component: TooltipLongContent,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TooltipLongContent>;

export const Default: Story = {};
