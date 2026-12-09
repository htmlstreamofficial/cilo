import type { Meta, StoryObj } from "@storybook/react-vite";

import { DismissibleAnnouncementsCarousel } from "@/blocks/carousel/b-carousel-13";

const meta: Meta<typeof DismissibleAnnouncementsCarousel> = {
  title: "Blocks/Carousel/DismissibleAnnouncementsCarousel",
  component: DismissibleAnnouncementsCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DismissibleAnnouncementsCarousel>;

export const Default: Story = {};
