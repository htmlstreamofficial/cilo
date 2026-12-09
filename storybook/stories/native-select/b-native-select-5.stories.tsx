import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectSizes } from "@/blocks/native-select/b-native-select-5";

const meta: Meta<typeof NativeSelectSizes> = {
  title: "Blocks/NativeSelect/NativeSelectSizes",
  component: NativeSelectSizes,
};

export default meta;
type Story = StoryObj<typeof NativeSelectSizes>;

export const Default: Story = {};
