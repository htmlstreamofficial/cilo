import type { Meta, StoryObj } from "@storybook/react-vite";

import { SeparatorList } from "@/blocks/separator/b-separator-4";

const meta: Meta<typeof SeparatorList> = {
  title: "Blocks/Separator/SeparatorList",
  component: SeparatorList,
};

export default meta;
type Story = StoryObj<typeof SeparatorList>;

export const Default: Story = {};
