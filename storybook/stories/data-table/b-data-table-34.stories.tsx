import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { TasksTable } from "@/blocks/data-table/b-data-table-34";

const meta: Meta<typeof TasksTable> = {
  title: "Blocks/DataTable/TasksTable",
  component: TasksTable,
  args: { onAddTask: fn(), onTaskAction: fn() },
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TasksTable>;

export const Default: Story = {};
