import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyHighlightedMatches } from "@/blocks/typography/b-typography-27";

const meta: Meta<typeof TypographyHighlightedMatches> = {
  title: "Blocks/Typography/TypographyHighlightedMatches",
  component: TypographyHighlightedMatches,
};

export default meta;
type Story = StoryObj<typeof TypographyHighlightedMatches>;

export const Default: Story = {};
