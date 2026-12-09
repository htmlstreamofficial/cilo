import type { Meta, StoryObj } from "@storybook/react-vite";

import { PeekCardsCarousel } from "@/blocks/carousel/b-carousel-15";

const meta: Meta<typeof PeekCardsCarousel> = {
  title: "Blocks/Carousel/PeekCardsCarousel",
  component: PeekCardsCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PeekCardsCarousel>;

export const Default: Story = {};
