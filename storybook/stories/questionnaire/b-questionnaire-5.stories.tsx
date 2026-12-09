import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireShortcuts } from "@/blocks/questionnaire/b-questionnaire-5";

const meta: Meta<typeof QuestionnaireShortcuts> = {
  title: "Blocks/Questionnaire/QuestionnaireShortcuts",
  component: QuestionnaireShortcuts,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireShortcuts>;

export const Default: Story = {};
