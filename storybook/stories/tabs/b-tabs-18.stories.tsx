import type { Meta, StoryObj } from "@storybook/react-vite";

import { AutomaticActivationTabs } from "@/blocks/tabs/b-tabs-18";

const meta: Meta<typeof AutomaticActivationTabs> = {
  title: "Blocks/Tabs/AutomaticActivationTabs",
  component: AutomaticActivationTabs,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AutomaticActivationTabs>;

export const Default: Story = {};
