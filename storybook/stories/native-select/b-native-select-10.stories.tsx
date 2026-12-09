import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectDependent } from "@/blocks/native-select/b-native-select-10";

const meta: Meta<typeof NativeSelectDependent> = {
  title: "Blocks/NativeSelect/NativeSelectDependent",
  component: NativeSelectDependent,
};

export default meta;
type Story = StoryObj<typeof NativeSelectDependent>;

export const Default: Story = {};
