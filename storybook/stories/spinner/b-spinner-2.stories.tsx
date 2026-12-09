import type { Meta, StoryObj } from "@storybook/react-vite";

import { SpinnerCustom } from "@/blocks/spinner/b-spinner-2";

const meta: Meta<typeof SpinnerCustom> = {
  title: "Blocks/Spinner/SpinnerCustom",
  component: SpinnerCustom,
};

export default meta;
type Story = StoryObj<typeof SpinnerCustom>;

export const Default: Story = {};
