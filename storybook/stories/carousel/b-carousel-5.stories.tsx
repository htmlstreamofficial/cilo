import type { Meta, StoryObj } from "@storybook/react-vite";

import { CarouselApiDemo } from "@/blocks/carousel/b-carousel-5";

const meta: Meta<typeof CarouselApiDemo> = {
  title: "Blocks/Carousel/CarouselApiDemo",
  component: CarouselApiDemo,
};

export default meta;
type Story = StoryObj<typeof CarouselApiDemo>;

export const Default: Story = {};
