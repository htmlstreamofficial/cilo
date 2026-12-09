import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyH3 } from "@/blocks/typography/b-typography-4";

const meta: Meta<typeof TypographyH3> = {
  title: "Blocks/Typography/TypographyH3",
  component: TypographyH3,
};

export default meta;
type Story = StoryObj<typeof TypographyH3>;

export const Default: Story = {};
