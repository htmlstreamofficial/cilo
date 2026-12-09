import type { Meta, StoryObj } from "@storybook/react-vite";

import { LoopingPhotoCarousel } from "@/blocks/carousel/b-carousel-7";

const meta: Meta<typeof LoopingPhotoCarousel> = {
  title: "Blocks/Carousel/LoopingPhotoCarousel",
  component: LoopingPhotoCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LoopingPhotoCarousel>;

export const Default: Story = {};
