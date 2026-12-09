import type { Meta, StoryObj } from "@storybook/react-vite";

import { SheetDemo } from "@/blocks/sheet/b-sheet-1";

const meta: Meta<typeof SheetDemo> = {
  title: "Blocks/Sheet/SheetDemo",
  component: SheetDemo,
};

export default meta;
type Story = StoryObj<typeof SheetDemo>;

export const Default: Story = {};
