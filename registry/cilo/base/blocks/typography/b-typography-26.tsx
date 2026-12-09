const LOCALE = "en-US";
// A fixed "now", so the server and the browser render the same relative times.
const NOW = Date.parse("2026-10-14T12:00:00Z");

type Plural = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

// Whole sentences per plural category, # for the count: a translation can then
// reorder words freely instead of gluing one onto a number.
const EVENTS: { who: string; count: number; at: string; message: Plural }[] = [
  {
    who: "Ines",
    count: 3,
    at: "2026-10-14T10:00:00Z",
    message: { one: "{who} uploaded # file", other: "{who} uploaded # files" },
  },
  {
    who: "Tom",
    count: 1,
    at: "2026-10-13T09:30:00Z",
    message: {
      one: "{who} left # comment",
      other: "{who} left # comments",
    },
  },
  {
    who: "Priya",
    count: 1200,
    at: "2026-10-02T16:00:00Z",
    message: {
      one: "{who} imported # row",
      other: "{who} imported # rows",
    },
  },
];

const plural = new Intl.PluralRules(LOCALE);
const number = new Intl.NumberFormat(LOCALE);
const relative = new Intl.RelativeTimeFormat(LOCALE, { numeric: "auto" });
const absolute = new Intl.DateTimeFormat(LOCALE, {
  dateStyle: "medium",
  timeZone: "UTC",
});
const full = new Intl.DateTimeFormat(LOCALE, {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "UTC",
});

function sentence({ who, count, message }: (typeof EVENTS)[number]) {
  const pattern = message[plural.select(count)] ?? message.other;
  return pattern.replace("{who}", who).replace("#", number.format(count));
}

// Recent times read relative; past a week the date itself is clearer.
function when(at: string) {
  const hours = Math.round((Date.parse(at) - NOW) / 3_600_000);
  if (hours > -24) return relative.format(hours, "hour");
  const days = Math.round(hours / 24);

  return days > -7
    ? relative.format(days, "day")
    : absolute.format(Date.parse(at));
}

function TypographyLocalizedCounts() {
  return (
    <ul className="flex w-full max-w-sm flex-col divide-y text-sm">
      {EVENTS.map((event) => (
        <li
          key={event.at}
          className="flex items-baseline justify-between gap-4 py-2"
        >
          <span className="tabular-nums">{sentence(event)}</span>
          <time
            dateTime={event.at}
            title={full.format(Date.parse(event.at))}
            className="shrink-0 text-muted-foreground tabular-nums"
          >
            {when(event.at)}
          </time>
        </li>
      ))}
    </ul>
  );
}

export { TypographyLocalizedCounts };
