import { Separator } from "@/components/ui/separator";

const SECTIONS = [
  {
    heading: "Billing",
    rows: [
      { term: "Plan", detail: "Team, yearly" },
      { term: "Next invoice", detail: "Nov 1" },
    ],
  },
  {
    heading: "Notifications",
    rows: [
      { term: "Weekly digest", detail: "On" },
      { term: "Mentions", detail: "Email and push" },
    ],
  },
];

// The heading names its section, so the rule beside it is decorative;
// a long heading keeps its text and the rule shrinks first.
function SectionHeadingRule() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 text-sm">
      {SECTIONS.map((section) => (
        <section key={section.heading} className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <h3 className="font-medium">{section.heading}</h3>
            <Separator aria-hidden="true" className="flex-1" />
          </div>
          <dl className="flex flex-col gap-2">
            {section.rows.map((row) => (
              <div key={row.term} className="flex justify-between gap-4">
                <dt>{row.term}</dt>
                <dd className="text-muted-foreground">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

export { SectionHeadingRule };
