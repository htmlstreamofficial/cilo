import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupSuggestedDraft } from "@/blocks/input-group/b-input-group-24";

const meta: Meta<typeof InputGroupSuggestedDraft> = {
  title: "Blocks/InputGroup/InputGroupSuggestedDraft",
  component: InputGroupSuggestedDraft,
};

export default meta;
type Story = StoryObj<typeof InputGroupSuggestedDraft>;

export const Default: Story = {};
