import { AspectRatio } from "@/components/ui/aspect-ratio";

// shadcn's example with a plain <img> in place of next/image: absolute and
// full-size, it fills the ratio box the way Image's fill prop does.
function AspectRatioPortrait() {
  return (
    <AspectRatio
      ratio={9 / 16}
      className="w-full max-w-[10rem] rounded-lg bg-muted"
    >
      <img
        src="https://avatar.vercel.sh/shadcn1"
        alt="Photo"
        className="absolute inset-0 size-full rounded-lg object-cover grayscale dark:brightness-20"
      />
    </AspectRatio>
  );
}

export { AspectRatioPortrait };
