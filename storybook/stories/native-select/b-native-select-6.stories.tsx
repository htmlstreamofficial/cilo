import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectWithField } from "@/blocks/native-select/b-native-select-6";

const meta: Meta<typeof NativeSelectWithField> = {
  title: "Blocks/NativeSelect/NativeSelectWithField",
  component: NativeSelectWithField,
};

export default meta;
type Story = StoryObj<typeof NativeSelectWithField>;

export const Default: Story = {};
