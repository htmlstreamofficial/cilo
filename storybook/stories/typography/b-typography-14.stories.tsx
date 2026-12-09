import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyMuted } from "@/blocks/typography/b-typography-14";

const meta: Meta<typeof TypographyMuted> = {
  title: "Blocks/Typography/TypographyMuted",
  component: TypographyMuted,
};

export default meta;
type Story = StoryObj<typeof TypographyMuted>;

export const Default: Story = {};
