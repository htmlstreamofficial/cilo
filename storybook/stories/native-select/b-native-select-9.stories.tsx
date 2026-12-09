import type { Meta, StoryObj } from "@storybook/react-vite";

import { NativeSelectSchedule } from "@/blocks/native-select/b-native-select-9";

const meta: Meta<typeof NativeSelectSchedule> = {
  title: "Blocks/NativeSelect/NativeSelectSchedule",
  component: NativeSelectSchedule,
};

export default meta;
type Story = StoryObj<typeof NativeSelectSchedule>;

export const Default: Story = {};
