import type { Meta, StoryObj } from "@storybook/react-vite";

import { DismissibleCallout } from "@/blocks/alert/b-alert-10";

const meta: Meta<typeof DismissibleCallout> = {
  title: "Blocks/Alert/DismissibleCallout",
  component: DismissibleCallout,
};

export default meta;
type Story = StoryObj<typeof DismissibleCallout>;

export const Default: Story = {};
