const STEPS = [
  {
    n: "01",
    title: "Install the CLI",
    body: "Run it once in the project root; it writes the config every later command reads.",
  },
  {
    n: "02",
    title: "Add a component",
    body: "Pick one by name and it lands in your source tree, where it is yours to edit.",
  },
  {
    n: "03",
    title: "Import it",
    body: "Use it like any other module of the app — there is no runtime package to update.",
  },
];

// role="list" keeps the position announced where list-style: none drops it (Safari),
// so the zero-padded number is only drawn: notation in mono, the title in words.
function TypographyNumberedSteps() {
  return (
    <ol role="list" className="flex flex-col gap-8">
      {STEPS.map((step) => (
        <li key={step.title}>
          <h3 className="flex items-baseline gap-3 scroll-m-20 text-2xl font-semibold tracking-tight">
            <span
              aria-hidden="true"
              className="font-mono text-muted-foreground tabular-nums"
            >
              {step.n}
            </span>
            {step.title}
          </h3>
          <p className="mt-2 max-w-prose leading-7">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

export { TypographyNumberedSteps };
