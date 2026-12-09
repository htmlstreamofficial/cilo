import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireOpenEnded } from "@/blocks/questionnaire/b-questionnaire-20";

const meta: Meta<typeof QuestionnaireOpenEnded> = {
  title: "Blocks/Questionnaire/QuestionnaireOpenEnded",
  component: QuestionnaireOpenEnded,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireOpenEnded>;

export const Default: Story = {};
