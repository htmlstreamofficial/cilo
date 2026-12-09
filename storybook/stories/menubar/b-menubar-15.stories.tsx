import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarCompact } from "@/blocks/menubar/b-menubar-15";

const meta: Meta<typeof MenubarCompact> = {
  title: "Blocks/Menubar/MenubarCompact",
  component: MenubarCompact,
};

export default meta;
type Story = StoryObj<typeof MenubarCompact>;

export const Default: Story = {};
