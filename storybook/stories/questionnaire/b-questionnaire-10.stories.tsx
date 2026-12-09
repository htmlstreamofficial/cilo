import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireNavigationState } from "@/blocks/questionnaire/b-questionnaire-10";

const meta: Meta<typeof QuestionnaireNavigationState> = {
  title: "Blocks/Questionnaire/QuestionnaireNavigationState",
  component: QuestionnaireNavigationState,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireNavigationState>;

export const Default: Story = {};
