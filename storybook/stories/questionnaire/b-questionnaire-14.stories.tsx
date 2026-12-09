import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireDialog } from "@/blocks/questionnaire/b-questionnaire-14";

const meta: Meta<typeof QuestionnaireDialog> = {
  title: "Blocks/Questionnaire/QuestionnaireDialog",
  component: QuestionnaireDialog,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireDialog>;

export const Default: Story = {};
