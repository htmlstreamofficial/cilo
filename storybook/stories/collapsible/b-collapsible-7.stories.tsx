import type { Meta, StoryObj } from "@storybook/react-vite";

import { InlineFoldCollapsible } from "@/blocks/collapsible/b-collapsible-7";

const meta: Meta<typeof InlineFoldCollapsible> = {
  title: "Blocks/Collapsible/InlineFoldCollapsible",
  component: InlineFoldCollapsible,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InlineFoldCollapsible>;

export const Default: Story = {};
