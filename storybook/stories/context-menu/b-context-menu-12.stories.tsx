import type { Meta, StoryObj } from "@storybook/react-vite";

import { InsetContextMenu } from "@/blocks/context-menu/b-context-menu-12";

const meta: Meta<typeof InsetContextMenu> = {
  title: "Blocks/ContextMenu/InsetContextMenu",
  component: InsetContextMenu,
};

export default meta;
type Story = StoryObj<typeof InsetContextMenu>;

export const Default: Story = {};
