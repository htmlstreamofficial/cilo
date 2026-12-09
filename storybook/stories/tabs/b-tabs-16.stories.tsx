import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResponsiveTabs } from "@/blocks/tabs/b-tabs-16";

const meta: Meta<typeof ResponsiveTabs> = {
  title: "Blocks/Tabs/ResponsiveTabs",
  component: ResponsiveTabs,
};

export default meta;
type Story = StoryObj<typeof ResponsiveTabs>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

// Below the container's md width the tab list gives way to the Select.
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
};
