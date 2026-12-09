import type { Meta, StoryObj } from "@storybook/react-vite";
import { fireEvent } from "storybook/test";

import { CoverAvatarCard } from "@/blocks/card/b-card-16";

const meta: Meta<typeof CoverAvatarCard> = {
  title: "Blocks/Card/CoverAvatarCard",
  component: CoverAvatarCard,
};

export default meta;
type Story = StoryObj<typeof CoverAvatarCard>;

export const Default: Story = {};

// The cover is a constant in the block, so the failure is fired on its image.
export const CoverUnavailable: Story = {
  play: async ({ canvasElement }) => {
    const cover = canvasElement.querySelector('img[alt=""]');
    if (cover) fireEvent.error(cover);
  },
};
