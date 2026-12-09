import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireAnimated } from "@/blocks/questionnaire/b-questionnaire-12";

const meta: Meta<typeof QuestionnaireAnimated> = {
  title: "Blocks/Questionnaire/QuestionnaireAnimated",
  component: QuestionnaireAnimated,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireAnimated>;

export const Default: Story = {};
