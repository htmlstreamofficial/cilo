import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectRequiredAnswer } from "@/blocks/native-select/b-native-select-7";

const meta: Meta<typeof NativeSelectRequiredAnswer> = {
  title: "Blocks/NativeSelect/NativeSelectRequiredAnswer",
  component: NativeSelectRequiredAnswer,
};

export default meta;
type Story = StoryObj<typeof NativeSelectRequiredAnswer>;

export const Default: Story = {};
