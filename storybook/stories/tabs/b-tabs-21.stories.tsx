import type { Meta, StoryObj } from "@storybook/react-vite";

import { DraftsAcrossTabs } from "@/blocks/tabs/b-tabs-21";

const meta: Meta<typeof DraftsAcrossTabs> = {
  title: "Blocks/Tabs/DraftsAcrossTabs",
  component: DraftsAcrossTabs,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DraftsAcrossTabs>;

export const Default: Story = {};
