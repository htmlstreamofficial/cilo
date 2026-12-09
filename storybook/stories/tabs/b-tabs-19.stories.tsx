import type { Meta, StoryObj } from "@storybook/react-vite";

import { LoadingPanelTabs } from "@/blocks/tabs/b-tabs-19";

const meta: Meta<typeof LoadingPanelTabs> = {
  title: "Blocks/Tabs/LoadingPanelTabs",
  component: LoadingPanelTabs,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LoadingPanelTabs>;

export const Default: Story = {};
