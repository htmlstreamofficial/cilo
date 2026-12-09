import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";

const PHOTO =
  "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80";

// The photo keeps one frame on every tile, so a wall of them lines up; what
// needs a hand sits over its top edge, and the caption alone names the product.
function ProductTileAspectRatio() {
  return (
    <figure className="flex w-full max-w-56 flex-col gap-2 text-sm">
      <AspectRatio ratio={4 / 3} className="rounded-lg bg-muted">
        <img
          src={PHOTO}
          alt=""
          className="absolute inset-0 size-full rounded-lg object-cover"
        />
        <span className="absolute inset-x-2 top-2 flex flex-wrap gap-1">
          <Badge variant="destructive">2 missing</Badge>
          <Badge variant="secondary">Low stock</Badge>
        </span>
      </AspectRatio>
      <figcaption className="flex justify-between gap-2">
        <span className="font-medium">Enamel mug · White</span>
        <span className="text-muted-foreground tabular-nums">4 left</span>
      </figcaption>
    </figure>
  );
}

export { ProductTileAspectRatio };
