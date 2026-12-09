import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireConditional } from "@/blocks/questionnaire/b-questionnaire-9";

const meta: Meta<typeof QuestionnaireConditional> = {
  title: "Blocks/Questionnaire/QuestionnaireConditional",
  component: QuestionnaireConditional,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireConditional>;

export const Default: Story = {};
