import type { Meta, StoryObj } from "@storybook/react-vite";

import { VerticalPanelTabs } from "@/blocks/tabs/b-tabs-22";

const meta: Meta<typeof VerticalPanelTabs> = {
  title: "Blocks/Tabs/VerticalPanelTabs",
  component: VerticalPanelTabs,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof VerticalPanelTabs>;

export const Default: Story = {};
