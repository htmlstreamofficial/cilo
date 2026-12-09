import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireDemo } from "@/blocks/questionnaire/b-questionnaire-1";

const meta: Meta<typeof QuestionnaireDemo> = {
  title: "Blocks/Questionnaire/QuestionnaireDemo",
  component: QuestionnaireDemo,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireDemo>;

export const Default: Story = {};
