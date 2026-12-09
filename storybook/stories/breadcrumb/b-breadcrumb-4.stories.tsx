import type { Meta, StoryObj } from "@storybook/react-vite";

import { BreadcrumbDropdown } from "@/blocks/breadcrumb/b-breadcrumb-4";

const meta: Meta<typeof BreadcrumbDropdown> = {
  title: "Blocks/Breadcrumb/BreadcrumbDropdown",
  component: BreadcrumbDropdown,
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BreadcrumbDropdown>;

export const Default: Story = {};
