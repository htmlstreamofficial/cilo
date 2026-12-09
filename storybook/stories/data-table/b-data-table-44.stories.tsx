import type { Meta, StoryObj } from "@storybook/react-vite";

import { TicketInbox } from "@/blocks/data-table/b-data-table-44";

const meta: Meta<typeof TicketInbox> = {
  title: "Blocks/DataTable/TicketInbox",
  component: TicketInbox,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TicketInbox>;

export const Default: Story = {};
