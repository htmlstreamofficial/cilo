import type { Meta, StoryObj } from "@storybook/react-vite";

import { StarterSuggestionsEmpty } from "@/blocks/empty/b-empty-9";

const meta: Meta<typeof StarterSuggestionsEmpty> = {
  title: "Blocks/Empty/StarterSuggestionsEmpty",
  component: StarterSuggestionsEmpty,
};

export default meta;
type Story = StoryObj<typeof StarterSuggestionsEmpty>;

export const Default: Story = {};
