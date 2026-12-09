import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireFreeform } from "@/blocks/questionnaire/b-questionnaire-3";

const meta: Meta<typeof QuestionnaireFreeform> = {
  title: "Blocks/Questionnaire/QuestionnaireFreeform",
  component: QuestionnaireFreeform,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireFreeform>;

export const Default: Story = {};
