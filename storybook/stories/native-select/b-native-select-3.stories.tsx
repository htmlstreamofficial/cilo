import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectDisabled } from "@/blocks/native-select/b-native-select-3";

const meta: Meta<typeof NativeSelectDisabled> = {
  title: "Blocks/NativeSelect/NativeSelectDisabled",
  component: NativeSelectDisabled,
};

export default meta;
type Story = StoryObj<typeof NativeSelectDisabled>;

export const Default: Story = {};
