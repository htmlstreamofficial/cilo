import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyBlockquote } from "@/blocks/typography/b-typography-7";

const meta: Meta<typeof TypographyBlockquote> = {
  title: "Blocks/Typography/TypographyBlockquote",
  component: TypographyBlockquote,
};

export default meta;
type Story = StoryObj<typeof TypographyBlockquote>;

export const Default: Story = {};
