import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuWithInset } from "@/blocks/dropdown-menu/b-dropdown-menu-15";

const meta: Meta<typeof DropdownMenuWithInset> = {
  title: "Blocks/DropdownMenu/DropdownMenuWithInset",
  component: DropdownMenuWithInset,
  decorators: [
    (Story) => (
      <div className="flex min-h-96 items-start justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DropdownMenuWithInset>;

export const Default: Story = {};
