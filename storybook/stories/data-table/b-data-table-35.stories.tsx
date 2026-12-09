import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";

import {
  ServerCustomersTable,
  type CustomerPage,
} from "@/blocks/data-table/b-data-table-35";

const meta: Meta<typeof ServerCustomersTable> = {
  title: "Blocks/DataTable/ServerCustomersTable",
  component: ServerCustomersTable,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ServerCustomersTable>;

// Top-level fetches stay stable across renders, as the seam asks.
function neverAnswers() {
  return new Promise<CustomerPage>(() => {});
}

function fails() {
  return Promise.reject(new Error("The customers service is unavailable."));
}

function noCustomers() {
  return Promise.resolve<CustomerPage>({ rows: [], total: 0 });
}

export const Default: Story = {};

// A search the stand-in server has no match for.
export const NoMatches: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Search customers..." }),
      "zz",
    );
  },
};

// The skeleton body under the real headers while a page is on its way.
export const Loading: Story = { args: { fetchPage: neverAnswers } };

export const LoadFailed: Story = { args: { fetchPage: fails } };

export const NoCustomersYet: Story = { args: { fetchPage: noCustomers } };
