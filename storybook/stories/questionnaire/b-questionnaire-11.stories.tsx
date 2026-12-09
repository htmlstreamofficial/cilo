import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireProgressExample } from "@/blocks/questionnaire/b-questionnaire-11";

const meta: Meta<typeof QuestionnaireProgressExample> = {
  title: "Blocks/Questionnaire/QuestionnaireProgressExample",
  component: QuestionnaireProgressExample,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireProgressExample>;

export const Default: Story = {};
