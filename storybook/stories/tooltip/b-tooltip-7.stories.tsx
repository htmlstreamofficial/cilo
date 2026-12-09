import type { Meta, StoryObj } from "@storybook/react-vite";

import { TooltipOnLink } from "@/blocks/tooltip/b-tooltip-7";

const meta: Meta<typeof TooltipOnLink> = {
  title: "Blocks/Tooltip/TooltipOnLink",
  component: TooltipOnLink,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TooltipOnLink>;

export const Default: Story = {};
