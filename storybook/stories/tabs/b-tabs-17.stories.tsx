import type { Meta, StoryObj } from "@storybook/react-vite";

import { ShowAllTabs } from "@/blocks/tabs/b-tabs-17";

const meta: Meta<typeof ShowAllTabs> = {
  title: "Blocks/Tabs/ShowAllTabs",
  component: ShowAllTabs,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ShowAllTabs>;

export const Default: Story = {};
