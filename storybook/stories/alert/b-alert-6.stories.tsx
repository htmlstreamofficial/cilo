import type { Meta, StoryObj } from "@storybook/react-vite";

import { BasicAlert } from "@/blocks/alert/b-alert-6";

const meta: Meta<typeof BasicAlert> = {
  title: "Blocks/Alert/BasicAlert",
  component: BasicAlert,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BasicAlert>;

export const Default: Story = {};
