import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyP } from "@/blocks/typography/b-typography-6";

const meta: Meta<typeof TypographyP> = {
  title: "Blocks/Typography/TypographyP",
  component: TypographyP,
};

export default meta;
type Story = StoryObj<typeof TypographyP>;

export const Default: Story = {};
