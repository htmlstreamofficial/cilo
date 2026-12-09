import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuSides } from "@/blocks/dropdown-menu/b-dropdown-menu-13";

const meta: Meta<typeof DropdownMenuSides> = {
  title: "Blocks/DropdownMenu/DropdownMenuSides",
  component: DropdownMenuSides,
  decorators: [
    (Story) => (
      <div className="flex min-h-96 items-start justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DropdownMenuSides>;

export const Default: Story = {};
