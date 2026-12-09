import { Badge } from "@/components/ui/badge";

const COLLECTIONS = [
  { name: "Summer", products: 25, count: "25 products" },
  { name: "Basics", products: 1, count: "1 product" },
  { name: "Sale", products: 1240, count: "1,240 products" },
];

const CAP = 99;

// Past the cap the badge shows "99+", which says more, not how many; the exact
// count still reaches screen readers, with its unit.
function CountSegmentBadge() {
  return (
    <div className="flex flex-col gap-2 text-sm">
      <p className="font-medium">Products per collection</p>
      <ul className="flex flex-wrap gap-3">
        {COLLECTIONS.map((c) => (
          <li key={c.name}>
            <Badge variant="outline">
              {c.name}
              <span aria-hidden="true" className="border-s ps-1 tabular-nums">
                {c.products > CAP ? `${CAP}+` : c.products}
              </span>
              <span className="sr-only">{`: ${c.count}`}</span>
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { CountSegmentBadge };
