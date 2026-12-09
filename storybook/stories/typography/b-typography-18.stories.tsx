import type { Meta, StoryObj } from "@storybook/react-vite";

import { DescriptionListTypography } from "@/blocks/typography/b-typography-18";

const meta: Meta<typeof DescriptionListTypography> = {
  title: "Blocks/Typography/DescriptionListTypography",
  component: DescriptionListTypography,
};

export default meta;
type Story = StoryObj<typeof DescriptionListTypography>;

export const Default: Story = {};
