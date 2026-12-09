import type { Meta, StoryObj } from "@storybook/react-vite";

import { SheetNoCloseButton } from "@/blocks/sheet/b-sheet-3";

const meta: Meta<typeof SheetNoCloseButton> = {
  title: "Blocks/Sheet/SheetNoCloseButton",
  component: SheetNoCloseButton,
};

export default meta;
type Story = StoryObj<typeof SheetNoCloseButton>;

export const Default: Story = {};
