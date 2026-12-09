import type { Meta, StoryObj } from "@storybook/react-vite";

import { NoCardOnFile } from "@/blocks/empty/b-empty-15";

const meta: Meta<typeof NoCardOnFile> = {
  title: "Blocks/Empty/NoCardOnFile",
  component: NoCardOnFile,
};

export default meta;
type Story = StoryObj<typeof NoCardOnFile>;

export const Default: Story = {};
