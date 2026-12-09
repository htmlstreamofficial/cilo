import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectDemo } from "@/blocks/native-select/b-native-select-1";

const meta: Meta<typeof NativeSelectDemo> = {
  title: "Blocks/NativeSelect/NativeSelectDemo",
  component: NativeSelectDemo,
};

export default meta;
type Story = StoryObj<typeof NativeSelectDemo>;

export const Default: Story = {};
