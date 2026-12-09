import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyLocalizedCounts } from "@/blocks/typography/b-typography-26";

const meta: Meta<typeof TypographyLocalizedCounts> = {
  title: "Blocks/Typography/TypographyLocalizedCounts",
  component: TypographyLocalizedCounts,
};

export default meta;
type Story = StoryObj<typeof TypographyLocalizedCounts>;

export const Default: Story = {};
