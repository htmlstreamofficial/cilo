import type { Meta, StoryObj } from "@storybook/react-vite";

import { HighlightedMatchesCommand } from "@/blocks/command/b-command-13";

const meta: Meta<typeof HighlightedMatchesCommand> = {
  title: "Blocks/Command/HighlightedMatchesCommand",
  component: HighlightedMatchesCommand,
};

export default meta;
type Story = StoryObj<typeof HighlightedMatchesCommand>;

export const Default: Story = {};
