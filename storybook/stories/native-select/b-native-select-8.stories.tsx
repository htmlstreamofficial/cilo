import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectRetiredAnswer } from "@/blocks/native-select/b-native-select-8";

const meta: Meta<typeof NativeSelectRetiredAnswer> = {
  title: "Blocks/NativeSelect/NativeSelectRetiredAnswer",
  component: NativeSelectRetiredAnswer,
};

export default meta;
type Story = StoryObj<typeof NativeSelectRetiredAnswer>;

export const Default: Story = {};
