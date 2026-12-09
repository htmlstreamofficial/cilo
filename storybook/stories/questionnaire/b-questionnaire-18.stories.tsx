import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireSubmitRetry } from "@/blocks/questionnaire/b-questionnaire-18";

const meta: Meta<typeof QuestionnaireSubmitRetry> = {
  title: "Blocks/Questionnaire/QuestionnaireSubmitRetry",
  component: QuestionnaireSubmitRetry,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireSubmitRetry>;

export const Default: Story = {};
