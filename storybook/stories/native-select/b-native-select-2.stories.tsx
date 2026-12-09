import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectGroups } from "@/blocks/native-select/b-native-select-2";

const meta: Meta<typeof NativeSelectGroups> = {
  title: "Blocks/NativeSelect/NativeSelectGroups",
  component: NativeSelectGroups,
};

export default meta;
type Story = StoryObj<typeof NativeSelectGroups>;

export const Default: Story = {};
