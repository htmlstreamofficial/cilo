import { cn } from "@/lib/utils";

const FACTS = [
  {
    label: "Ship to",
    lines: ["Ines Moreau", "14 Rue des Lilas", "Lyon 69003, France"],
  },
  { label: "Billed", lines: ["Same as shipping"] },
  { label: "Courier", lines: ["Colissimo Express", "Tracking 6A12345678901"] },
  { label: "Contact", lines: ["ines.moreau@example.com", "+33 6 12 34 56 78"] },
];

// A label column a third wide; each value's first line is read, the rest quieter detail
// that wraps rather than clips an address or number. The lead fact is heavier.
function DescriptionListTypography() {
  return (
    <dl className="grid w-full max-w-sm grid-cols-3 gap-x-4 gap-y-3 text-sm">
      {FACTS.map((fact, i) => (
        <div key={fact.label} className="contents">
          <dt className="text-muted-foreground">{fact.label}</dt>
          <dd className="col-span-2 min-w-0">
            {fact.lines.map((line, j) => (
              <span
                key={line}
                className={cn(
                  "block break-words",
                  j > 0 && "text-muted-foreground",
                  i === 0 && j === 0 && "font-medium",
                )}
              >
                {line}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export { DescriptionListTypography };
