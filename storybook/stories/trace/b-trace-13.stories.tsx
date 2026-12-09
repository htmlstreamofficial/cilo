import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceCommit } from "@/blocks/trace/b-trace-13";

const meta: Meta<typeof TraceCommit> = {
  title: "Blocks/Trace/TraceCommit",
  component: TraceCommit,
};

export default meta;
type Story = StoryObj<typeof TraceCommit>;

export const Default: Story = {};
