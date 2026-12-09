import type { Meta, StoryObj } from "@storybook/react-vite";

import { AmountTypography } from "@/blocks/typography/b-typography-19";

const meta: Meta<typeof AmountTypography> = {
  title: "Blocks/Typography/AmountTypography",
  component: AmountTypography,
};

export default meta;
type Story = StoryObj<typeof AmountTypography>;

export const Default: Story = {};
