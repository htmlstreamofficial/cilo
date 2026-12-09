import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyH2 } from "@/blocks/typography/b-typography-3";

const meta: Meta<typeof TypographyH2> = {
  title: "Blocks/Typography/TypographyH2",
  component: TypographyH2,
};

export default meta;
type Story = StoryObj<typeof TypographyH2>;

export const Default: Story = {};
