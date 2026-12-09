import type { Meta, StoryObj } from "@storybook/react-vite";

import { LinkedCurrentBreadcrumb } from "@/blocks/breadcrumb/b-breadcrumb-8";

const meta: Meta<typeof LinkedCurrentBreadcrumb> = {
  title: "Blocks/Breadcrumb/LinkedCurrentBreadcrumb",
  component: LinkedCurrentBreadcrumb,
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LinkedCurrentBreadcrumb>;

export const Default: Story = {};
