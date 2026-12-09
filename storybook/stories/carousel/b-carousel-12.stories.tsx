import type { Meta, StoryObj } from "@storybook/react-vite";

import { DestinationStepsCarousel } from "@/blocks/carousel/b-carousel-12";

const meta: Meta<typeof DestinationStepsCarousel> = {
  title: "Blocks/Carousel/DestinationStepsCarousel",
  component: DestinationStepsCarousel,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl px-12">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DestinationStepsCarousel>;

export const Default: Story = {};
