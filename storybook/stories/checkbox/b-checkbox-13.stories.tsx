import type { Meta, StoryObj } from "@storybook/react-vite";

import { LockedMemberParentCheckbox } from "@/blocks/checkbox/b-checkbox-13";

const meta: Meta<typeof LockedMemberParentCheckbox> = {
  title: "Blocks/Checkbox/LockedMemberParentCheckbox",
  component: LockedMemberParentCheckbox,
};

export default meta;
type Story = StoryObj<typeof LockedMemberParentCheckbox>;

export const Default: Story = {};
