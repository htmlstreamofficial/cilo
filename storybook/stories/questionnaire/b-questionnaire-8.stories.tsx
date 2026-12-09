import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireResume } from "@/blocks/questionnaire/b-questionnaire-8";

const meta: Meta<typeof QuestionnaireResume> = {
  title: "Blocks/Questionnaire/QuestionnaireResume",
  component: QuestionnaireResume,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireResume>;

export const Default: Story = {};
