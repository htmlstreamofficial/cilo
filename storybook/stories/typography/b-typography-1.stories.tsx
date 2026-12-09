import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyDemo } from "@/blocks/typography/b-typography-1";

const meta: Meta<typeof TypographyDemo> = {
  title: "Blocks/Typography/TypographyDemo",
  component: TypographyDemo,
};

export default meta;
type Story = StoryObj<typeof TypographyDemo>;

export const Default: Story = {};
