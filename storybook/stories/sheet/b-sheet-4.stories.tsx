import type { Meta, StoryObj } from "@storybook/react-vite";

import { DockingSheet } from "@/blocks/sheet/b-sheet-4";

const meta: Meta<typeof DockingSheet> = {
  title: "Blocks/Sheet/DockingSheet",
  component: DockingSheet,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DockingSheet>;

export const Default: Story = {};
