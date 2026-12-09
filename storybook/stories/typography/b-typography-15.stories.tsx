import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypographyNumberedSteps } from "@/blocks/typography/b-typography-15";

const meta: Meta<typeof TypographyNumberedSteps> = {
  title: "Blocks/Typography/TypographyNumberedSteps",
  component: TypographyNumberedSteps,
};

export default meta;
type Story = StoryObj<typeof TypographyNumberedSteps>;

export const Default: Story = {};
