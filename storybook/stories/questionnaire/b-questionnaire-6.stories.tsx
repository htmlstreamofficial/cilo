import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireValidation } from "@/blocks/questionnaire/b-questionnaire-6";

const meta: Meta<typeof QuestionnaireValidation> = {
  title: "Blocks/Questionnaire/QuestionnaireValidation",
  component: QuestionnaireValidation,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireValidation>;

export const Default: Story = {};
