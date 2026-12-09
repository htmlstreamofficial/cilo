import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuestionnaireBranchingPath } from "@/blocks/questionnaire/b-questionnaire-17";

const meta: Meta<typeof QuestionnaireBranchingPath> = {
  title: "Blocks/Questionnaire/QuestionnaireBranchingPath",
  component: QuestionnaireBranchingPath,
};

export default meta;
type Story = StoryObj<typeof QuestionnaireBranchingPath>;

export const Default: Story = {};
