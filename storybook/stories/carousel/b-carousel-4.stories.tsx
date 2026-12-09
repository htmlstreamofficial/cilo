import type { Meta, StoryObj } from "@storybook/react-vite";

import { CarouselOrientation } from "@/blocks/carousel/b-carousel-4";

const meta: Meta<typeof CarouselOrientation> = {
  title: "Blocks/Carousel/CarouselOrientation",
  component: CarouselOrientation,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl px-12 py-12">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CarouselOrientation>;

export const Default: Story = {};
