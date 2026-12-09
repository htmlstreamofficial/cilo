import type { Meta, StoryObj } from "@storybook/react-vite";

import { SwitchingSubject } from "@/blocks/skeleton/b-skeleton-11";

const meta: Meta<typeof SwitchingSubject> = {
  title: "Blocks/Skeleton/SwitchingSubject",
  component: SwitchingSubject,
};

export default meta;
type Story = StoryObj<typeof SwitchingSubject>;

export const Default: Story = {};
