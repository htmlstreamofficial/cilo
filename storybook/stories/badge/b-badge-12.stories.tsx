import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusDefinitionTooltip } from "@/blocks/badge/b-badge-12";

const meta: Meta<typeof StatusDefinitionTooltip> = {
  title: "Blocks/Badge/StatusDefinitionTooltip",
  component: StatusDefinitionTooltip,
};

export default meta;
type Story = StoryObj<typeof StatusDefinitionTooltip>;

export const Default: Story = {};
