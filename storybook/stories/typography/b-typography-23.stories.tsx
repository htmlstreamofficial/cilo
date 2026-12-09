import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyQuoteWithAttribution } from "@/blocks/typography/b-typography-23";

const meta: Meta<typeof TypographyQuoteWithAttribution> = {
  title: "Blocks/Typography/TypographyQuoteWithAttribution",
  component: TypographyQuoteWithAttribution,
};

export default meta;
type Story = StoryObj<typeof TypographyQuoteWithAttribution>;

export const Default: Story = {};
