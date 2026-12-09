import type { Meta, StoryObj } from "@storybook/react-vite";

import { PreviewSheetWithHeaderTools } from "@/blocks/sheet/b-sheet-5";

const meta: Meta<typeof PreviewSheetWithHeaderTools> = {
  title: "Blocks/Sheet/PreviewSheetWithHeaderTools",
  component: PreviewSheetWithHeaderTools,
};

export default meta;
type Story = StoryObj<typeof PreviewSheetWithHeaderTools>;

export const Default: Story = {};
