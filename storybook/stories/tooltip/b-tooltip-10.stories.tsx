import type { Meta, StoryObj } from "@storybook/react-vite";

import { OverflowCountTooltip } from "@/blocks/tooltip/b-tooltip-10";

const meta: Meta<typeof OverflowCountTooltip> = {
  title: "Blocks/Tooltip/OverflowCountTooltip",
  component: OverflowCountTooltip,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof OverflowCountTooltip>;

export const Default: Story = {};
