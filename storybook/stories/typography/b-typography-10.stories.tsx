import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyInlineCode } from "@/blocks/typography/b-typography-10";

const meta: Meta<typeof TypographyInlineCode> = {
  title: "Blocks/Typography/TypographyInlineCode",
  component: TypographyInlineCode,
};

export default meta;
type Story = StoryObj<typeof TypographyInlineCode>;

export const Default: Story = {};
