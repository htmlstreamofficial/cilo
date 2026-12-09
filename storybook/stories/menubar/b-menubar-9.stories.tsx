import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarFormat } from "@/blocks/menubar/b-menubar-9";

const meta: Meta<typeof MenubarFormat> = {
  title: "Blocks/Menubar/MenubarFormat",
  component: MenubarFormat,
};

export default meta;
type Story = StoryObj<typeof MenubarFormat>;

export const Default: Story = {};
