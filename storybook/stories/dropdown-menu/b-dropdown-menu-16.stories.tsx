import type { Meta, StoryObj } from "@storybook/react-vite";

import { RenameDropdownMenu } from "@/blocks/dropdown-menu/b-dropdown-menu-16";

const meta: Meta<typeof RenameDropdownMenu> = {
  title: "Blocks/DropdownMenu/RenameDropdownMenu",
  component: RenameDropdownMenu,
  decorators: [
    (Story) => (
      <div className="flex min-h-96 items-start justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RenameDropdownMenu>;

export const Default: Story = {};
