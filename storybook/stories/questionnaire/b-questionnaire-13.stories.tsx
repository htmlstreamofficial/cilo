import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireCard } from "@/blocks/questionnaire/b-questionnaire-13";

const meta: Meta<typeof QuestionnaireCard> = {
  title: "Blocks/Questionnaire/QuestionnaireCard",
  component: QuestionnaireCard,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireCard>;

export const Default: Story = {};
