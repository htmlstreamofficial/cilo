import type { Meta, StoryObj } from "@storybook/react-vite";

import { AlertDisabledReason } from "@/blocks/alert/b-alert-7";

const meta: Meta<typeof AlertDisabledReason> = {
  title: "Blocks/Alert/AlertDisabledReason",
  component: AlertDisabledReason,
  decorators: [
    (Story) => (
      <div className="max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AlertDisabledReason>;

export const Default: Story = {};
