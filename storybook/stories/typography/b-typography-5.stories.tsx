import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyH4 } from "@/blocks/typography/b-typography-5";

const meta: Meta<typeof TypographyH4> = {
  title: "Blocks/Typography/TypographyH4",
  component: TypographyH4,
};

export default meta;
type Story = StoryObj<typeof TypographyH4>;

export const Default: Story = {};
