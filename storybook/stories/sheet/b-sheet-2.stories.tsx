import type { Meta, StoryObj } from "@storybook/react-vite";

import { SheetSide } from "@/blocks/sheet/b-sheet-2";

const meta: Meta<typeof SheetSide> = {
  title: "Blocks/Sheet/SheetSide",
  component: SheetSide,
};

export default meta;
type Story = StoryObj<typeof SheetSide>;

export const Default: Story = {};
