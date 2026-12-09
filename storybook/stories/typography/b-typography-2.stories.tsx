import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyH1 } from "@/blocks/typography/b-typography-2";

const meta: Meta<typeof TypographyH1> = {
  title: "Blocks/Typography/TypographyH1",
  component: TypographyH1,
};

export default meta;
type Story = StoryObj<typeof TypographyH1>;

export const Default: Story = {};
