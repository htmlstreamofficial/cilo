import type { Meta, StoryObj } from "@storybook/react-vite";

import { AutoOpenCollapsible } from "@/blocks/collapsible/b-collapsible-6";

const meta: Meta<typeof AutoOpenCollapsible> = {
  title: "Blocks/Collapsible/AutoOpenCollapsible",
  component: AutoOpenCollapsible,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AutoOpenCollapsible>;

export const Default: Story = {};
