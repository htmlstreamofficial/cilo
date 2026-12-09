import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyLead } from "@/blocks/typography/b-typography-11";

const meta: Meta<typeof TypographyLead> = {
  title: "Blocks/Typography/TypographyLead",
  component: TypographyLead,
};

export default meta;
type Story = StoryObj<typeof TypographyLead>;

export const Default: Story = {};
