import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireSkipExample } from "@/blocks/questionnaire/b-questionnaire-4";

const meta: Meta<typeof QuestionnaireSkipExample> = {
  title: "Blocks/Questionnaire/QuestionnaireSkipExample",
  component: QuestionnaireSkipExample,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireSkipExample>;

export const Default: Story = {};
