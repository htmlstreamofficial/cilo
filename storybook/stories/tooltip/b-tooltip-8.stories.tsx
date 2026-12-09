import type { Meta, StoryObj } from "@storybook/react-vite";

import { TooltipFormatted } from "@/blocks/tooltip/b-tooltip-8";

const meta: Meta<typeof TooltipFormatted> = {
  title: "Blocks/Tooltip/TooltipFormatted",
  component: TooltipFormatted,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TooltipFormatted>;

export const Default: Story = {};
