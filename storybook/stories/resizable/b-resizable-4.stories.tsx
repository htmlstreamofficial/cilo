import type { Meta, StoryObj } from "@storybook/react-vite";

import { ControlledResizable } from "@/blocks/resizable/b-resizable-4";

const meta: Meta<typeof ControlledResizable> = {
  title: "Blocks/Resizable/ControlledResizable",
  component: ControlledResizable,
};

export default meta;
type Story = StoryObj<typeof ControlledResizable>;

export const Default: Story = {};
