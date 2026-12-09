import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyLarge } from "@/blocks/typography/b-typography-12";

const meta: Meta<typeof TypographyLarge> = {
  title: "Blocks/Typography/TypographyLarge",
  component: TypographyLarge,
};

export default meta;
type Story = StoryObj<typeof TypographyLarge>;

export const Default: Story = {};
