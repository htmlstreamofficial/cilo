import type { Meta, StoryObj } from "@storybook/react-vite";

import { DescriptionListWithCopy } from "@/blocks/typography/b-typography-20";

const meta: Meta<typeof DescriptionListWithCopy> = {
  title: "Blocks/Typography/DescriptionListWithCopy",
  component: DescriptionListWithCopy,
};

export default meta;
type Story = StoryObj<typeof DescriptionListWithCopy>;

export const Default: Story = {};
