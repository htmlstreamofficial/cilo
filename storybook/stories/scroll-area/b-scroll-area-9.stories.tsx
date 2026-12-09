import type { Meta, StoryObj } from "@storybook/react-vite";

import { FilterScopeScrollArea } from "@/blocks/scroll-area/b-scroll-area-9";

const meta: Meta<typeof FilterScopeScrollArea> = {
  title: "Blocks/ScrollArea/FilterScopeScrollArea",
  component: FilterScopeScrollArea,
};

export default meta;
type Story = StoryObj<typeof FilterScopeScrollArea>;

export const Default: Story = {};
