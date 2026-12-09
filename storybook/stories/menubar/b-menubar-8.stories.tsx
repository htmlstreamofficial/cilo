import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarWithShortcuts } from "@/blocks/menubar/b-menubar-8";

const meta: Meta<typeof MenubarWithShortcuts> = {
  title: "Blocks/Menubar/MenubarWithShortcuts",
  component: MenubarWithShortcuts,
};

export default meta;
type Story = StoryObj<typeof MenubarWithShortcuts>;

export const Default: Story = {};
