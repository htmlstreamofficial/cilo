import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyLongIdentifiers } from "@/blocks/typography/b-typography-25";

const meta: Meta<typeof TypographyLongIdentifiers> = {
  title: "Blocks/Typography/TypographyLongIdentifiers",
  component: TypographyLongIdentifiers,
};

export default meta;
type Story = StoryObj<typeof TypographyLongIdentifiers>;

export const Default: Story = {};
