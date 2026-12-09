import type { Meta, StoryObj } from "@storybook/react-vite";

import { TooltipWithIcon } from "@/blocks/tooltip/b-tooltip-5";

const meta: Meta<typeof TooltipWithIcon> = {
  title: "Blocks/Tooltip/TooltipWithIcon",
  component: TooltipWithIcon,
  decorators: [
    (Story) => (
      <div className="flex min-h-64 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TooltipWithIcon>;

export const Default: Story = {};
