import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconBreadcrumb } from "@/blocks/breadcrumb/b-breadcrumb-7";

const meta: Meta<typeof IconBreadcrumb> = {
  title: "Blocks/Breadcrumb/IconBreadcrumb",
  component: IconBreadcrumb,
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof IconBreadcrumb>;

export const Default: Story = {};
