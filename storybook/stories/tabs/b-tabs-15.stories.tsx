import type { Meta, StoryObj } from "@storybook/react-vite";

import { SearchCountTabs } from "@/blocks/tabs/b-tabs-15";

const meta: Meta<typeof SearchCountTabs> = {
  title: "Blocks/Tabs/SearchCountTabs",
  component: SearchCountTabs,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SearchCountTabs>;

export const Default: Story = {};
