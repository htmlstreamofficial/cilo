import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnavailableReasonTabs } from "@/blocks/tabs/b-tabs-20";

const meta: Meta<typeof UnavailableReasonTabs> = {
  title: "Blocks/Tabs/UnavailableReasonTabs",
  component: UnavailableReasonTabs,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof UnavailableReasonTabs>;

export const Default: Story = {};
