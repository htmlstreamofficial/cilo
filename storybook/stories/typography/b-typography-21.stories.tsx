import type { Meta, StoryObj } from "@storybook/react-vite";

import { MeasuredClamp } from "@/blocks/typography/b-typography-21";

const meta: Meta<typeof MeasuredClamp> = {
  title: "Blocks/Typography/MeasuredClamp",
  component: MeasuredClamp,
};

export default meta;
type Story = StoryObj<typeof MeasuredClamp>;

export const Default: Story = {};
