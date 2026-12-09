import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyFootnotes } from "@/blocks/typography/b-typography-24";

const meta: Meta<typeof TypographyFootnotes> = {
  title: "Blocks/Typography/TypographyFootnotes",
  component: TypographyFootnotes,
};

export default meta;
type Story = StoryObj<typeof TypographyFootnotes>;

export const Default: Story = {};
