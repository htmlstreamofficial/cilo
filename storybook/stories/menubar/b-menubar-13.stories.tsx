import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarWithInset } from "@/blocks/menubar/b-menubar-13";

const meta: Meta<typeof MenubarWithInset> = {
  title: "Blocks/Menubar/MenubarWithInset",
  component: MenubarWithInset,
};

export default meta;
type Story = StoryObj<typeof MenubarWithInset>;

export const Default: Story = {};
