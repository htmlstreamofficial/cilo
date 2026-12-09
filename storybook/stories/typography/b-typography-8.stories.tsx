import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyTable } from "@/blocks/typography/b-typography-8";

const meta: Meta<typeof TypographyTable> = {
  title: "Blocks/Typography/TypographyTable",
  component: TypographyTable,
};

export default meta;
type Story = StoryObj<typeof TypographyTable>;

export const Default: Story = {};
