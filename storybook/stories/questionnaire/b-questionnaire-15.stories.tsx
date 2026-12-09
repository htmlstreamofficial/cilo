import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireApprovalSteps } from "@/blocks/questionnaire/b-questionnaire-15";

const meta: Meta<typeof QuestionnaireApprovalSteps> = {
  title: "Blocks/Questionnaire/QuestionnaireApprovalSteps",
  component: QuestionnaireApprovalSteps,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireApprovalSteps>;

export const Default: Story = {};
