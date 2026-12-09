import type { Meta, StoryObj } from "@storybook/react-vite";

import { NumberBreakdownTooltip } from "@/blocks/tooltip/b-tooltip-9";

const meta: Meta<typeof NumberBreakdownTooltip> = {
  title: "Blocks/Tooltip/NumberBreakdownTooltip",
  component: NumberBreakdownTooltip,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NumberBreakdownTooltip>;

export const Default: Story = {};
