import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizablePanelsThatScroll } from "@/blocks/resizable/b-resizable-12";

const meta: Meta<typeof ResizablePanelsThatScroll> = {
  title: "Blocks/Resizable/ResizablePanelsThatScroll",
  component: ResizablePanelsThatScroll,
};

export default meta;
type Story = StoryObj<typeof ResizablePanelsThatScroll>;

export const Default: Story = {};
