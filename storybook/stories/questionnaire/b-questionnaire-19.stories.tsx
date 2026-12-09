import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireAutoAdvance } from "@/blocks/questionnaire/b-questionnaire-19";

const meta: Meta<typeof QuestionnaireAutoAdvance> = {
  title: "Blocks/Questionnaire/QuestionnaireAutoAdvance",
  component: QuestionnaireAutoAdvance,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireAutoAdvance>;

export const Default: Story = {};
