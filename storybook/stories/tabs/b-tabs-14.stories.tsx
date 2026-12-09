import type { Meta, StoryObj } from "@storybook/react-vite";

import { SavedViewsTabs } from "@/blocks/tabs/b-tabs-14";

const meta: Meta<typeof SavedViewsTabs> = {
  title: "Blocks/Tabs/SavedViewsTabs",
  component: SavedViewsTabs,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SavedViewsTabs>;

export const Default: Story = {};
