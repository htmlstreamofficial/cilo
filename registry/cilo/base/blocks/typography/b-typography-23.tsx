const SOURCE = {
  url: "https://example.com/essays/notes-on-open-code",
  speaker: "Mara Lindqvist",
  role: "design engineer",
  work: "Notes on Open Code",
};

// The quote keeps its own paragraphs; who said it and where sits outside it,
// with the work's title in cite and a visible link, since cite= is never shown.
function TypographyQuoteWithAttribution() {
  return (
    <figure className="flex w-full max-w-prose flex-col gap-3">
      <blockquote
        cite={SOURCE.url}
        className="flex flex-col gap-3 border-l-2 pl-6 italic"
      >
        <p className="leading-7">
          A registry is only as good as what lands in the user&apos;s tree. If
          it doesn&apos;t compile there, it doesn&apos;t ship.
        </p>
        <p className="leading-7">Everything else is a preview.</p>
      </blockquote>
      <figcaption className="pl-6 text-sm text-muted-foreground">
        {SOURCE.speaker}, {SOURCE.role} — <cite>{SOURCE.work}</cite>,{" "}
        <a
          href={SOURCE.url}
          className="font-medium text-primary underline underline-offset-4"
        >
          read the essay
        </a>
      </figcaption>
    </figure>
  );
}

export { TypographyQuoteWithAttribution };
