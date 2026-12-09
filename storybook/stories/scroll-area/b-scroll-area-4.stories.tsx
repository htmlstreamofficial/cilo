import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollRuleScrollArea } from "@/blocks/scroll-area/b-scroll-area-4";

const meta: Meta<typeof ScrollRuleScrollArea> = {
  title: "Blocks/ScrollArea/ScrollRuleScrollArea",
  component: ScrollRuleScrollArea,
};

export default meta;
type Story = StoryObj<typeof ScrollRuleScrollArea>;

export const Default: Story = {};
