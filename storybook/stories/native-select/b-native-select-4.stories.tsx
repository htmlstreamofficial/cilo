import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectInvalid } from "@/blocks/native-select/b-native-select-4";

const meta: Meta<typeof NativeSelectInvalid> = {
  title: "Blocks/NativeSelect/NativeSelectInvalid",
  component: NativeSelectInvalid,
};

export default meta;
type Story = StoryObj<typeof NativeSelectInvalid>;

export const Default: Story = {};
