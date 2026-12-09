import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollAreaCode } from "@/blocks/scroll-area/b-scroll-area-3";

const meta: Meta<typeof ScrollAreaCode> = {
  title: "Blocks/ScrollArea/ScrollAreaCode",
  component: ScrollAreaCode,
  decorators: [
    (Story) => (
      <div className="flex min-h-80 items-center justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ScrollAreaCode>;

export const Default: Story = {};
