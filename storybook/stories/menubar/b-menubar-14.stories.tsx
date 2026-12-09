import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarLiveView } from "@/blocks/menubar/b-menubar-14";

const meta: Meta<typeof MenubarLiveView> = {
  title: "Blocks/Menubar/MenubarLiveView",
  component: MenubarLiveView,
};

export default meta;
type Story = StoryObj<typeof MenubarLiveView>;

export const Default: Story = {};
