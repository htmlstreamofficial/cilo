import type { Meta, StoryObj } from "@storybook/react-vite";

import { MultipleDatePicker } from "@/blocks/date-picker/b-date-picker-8";

const meta: Meta<typeof MultipleDatePicker> = {
  title: "Blocks/DatePicker/MultipleDatePicker",
  component: MultipleDatePicker,
};

export default meta;
type Story = StoryObj<typeof MultipleDatePicker>;

export const Default: Story = {};
