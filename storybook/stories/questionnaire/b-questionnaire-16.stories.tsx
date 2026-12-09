import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireReview } from "@/blocks/questionnaire/b-questionnaire-16";

const meta: Meta<typeof QuestionnaireReview> = {
  title: "Blocks/Questionnaire/QuestionnaireReview",
  component: QuestionnaireReview,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireReview>;

export const Default: Story = {};
