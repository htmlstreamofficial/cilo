import type { Meta, StoryObj } from "@storybook/react-vite";

import { ThumbnailGalleryCarousel } from "@/blocks/carousel/b-carousel-9";

const meta: Meta<typeof ThumbnailGalleryCarousel> = {
  title: "Blocks/Carousel/ThumbnailGalleryCarousel",
  component: ThumbnailGalleryCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ThumbnailGalleryCarousel>;

export const Default: Story = {};
