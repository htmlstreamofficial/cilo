import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarSelectionEdit } from "@/blocks/menubar/b-menubar-16";

const meta: Meta<typeof MenubarSelectionEdit> = {
  title: "Blocks/Menubar/MenubarSelectionEdit",
  component: MenubarSelectionEdit,
};

export default meta;
type Story = StoryObj<typeof MenubarSelectionEdit>;

export const Default: Story = {};
