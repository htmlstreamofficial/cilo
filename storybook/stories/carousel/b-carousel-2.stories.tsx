import type { Meta, StoryObj } from "@storybook/react-vite";

import { CarouselSize } from "@/blocks/carousel/b-carousel-2";

const meta: Meta<typeof CarouselSize> = {
  title: "Blocks/Carousel/CarouselSize",
  component: CarouselSize,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl px-12">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CarouselSize>;

export const Default: Story = {};
