import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireMultiple } from "@/blocks/questionnaire/b-questionnaire-2";

const meta: Meta<typeof QuestionnaireMultiple> = {
  title: "Blocks/Questionnaire/QuestionnaireMultiple",
  component: QuestionnaireMultiple,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireMultiple>;

export const Default: Story = {};
