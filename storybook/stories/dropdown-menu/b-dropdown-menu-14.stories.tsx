import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuInDialog } from "@/blocks/dropdown-menu/b-dropdown-menu-14";

const meta: Meta<typeof DropdownMenuInDialog> = {
  title: "Blocks/DropdownMenu/DropdownMenuInDialog",
  component: DropdownMenuInDialog,
  decorators: [
    (Story) => (
      <div className="flex min-h-96 items-start justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DropdownMenuInDialog>;

export const Default: Story = {};
