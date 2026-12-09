import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireControlled } from "@/blocks/questionnaire/b-questionnaire-7";

const meta: Meta<typeof QuestionnaireControlled> = {
  title: "Blocks/Questionnaire/QuestionnaireControlled",
  component: QuestionnaireControlled,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireControlled>;

export const Default: Story = {};
