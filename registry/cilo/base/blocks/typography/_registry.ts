import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

// shadcn ships no typography component: each block is plain elements with
// utility classes; only the copy button needs a stock primitive.
export const TYPOGRAPHY_BLOCKS = [
  block("b-typography-1", {
    title: "Typography Article",
    description:
      "A whole article styled with utility classes — h1, lead, h2 with a rule, paragraphs with a link, blockquote, h3, list and table — showing how the pieces space against each other.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyDemo",
    shadcnAdapted: "a working anchor id added",
  }),
  block("b-typography-2", {
    title: "Heading 1",
    description:
      "A page title as h1: extra-bold 4xl, tight tracking, balanced line breaks.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyH1",
  }),
  block("b-typography-3", {
    title: "Heading 2",
    description: "A section heading as h2: semibold 3xl over a bottom rule.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyH2",
  }),
  block("b-typography-4", {
    title: "Heading 3",
    description: "A subsection heading as h3: semibold 2xl.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyH3",
  }),
  block("b-typography-5", {
    title: "Heading 4",
    description: "A minor heading as h4: semibold xl.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyH4",
  }),
  block("b-typography-6", {
    title: "Paragraph",
    description:
      "Body text with a 7 line height; a paragraph after another gets a top margin.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyP",
  }),
  block("b-typography-7", {
    title: "Blockquote",
    description:
      "A quotation as blockquote: italic, indented behind a left rule.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyBlockquote",
  }),
  block("b-typography-8", {
    title: "Table",
    description:
      "A plain HTML table with bordered cells and striped rows, in a wrapper that scrolls when it is too wide.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyTable",
  }),
  block("b-typography-9", {
    title: "List",
    description: "An unordered list with disc markers and spaced items.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyList",
  }),
  block("b-typography-10", {
    title: "Inline Code",
    description:
      "A code element on a muted chip in the mono font, for identifiers inside prose.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyInlineCode",
    shadcnAdapted: "standard spacing instead of arbitrary values",
  }),
  block("b-typography-11", {
    title: "Lead",
    description:
      "An introductory paragraph in larger muted text, under a title.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyLead",
  }),
  block("b-typography-12", {
    title: "Large Text",
    description: "Emphasized text in semibold lg that is not a heading.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyLarge",
  }),
  block("b-typography-13", {
    title: "Small Text",
    description:
      "A small element in medium-weight sm with no leading, for labels and fine print.",
    categories: ["typography-examples"],
    shadcnExample: "TypographySmall",
  }),
  block("b-typography-14", {
    title: "Muted Text",
    description:
      "A secondary sm paragraph in the muted foreground, for hints under a control.",
    categories: ["typography-examples"],
    shadcnExample: "TypographyMuted",
  }),
  block("b-typography-15", {
    title: "Numbered Steps",
    description:
      "A guide as an ordered list of steps: each step an h3 with a zero-padded mono number and a paragraph held to a reading measure.",
    categories: ["typography-examples"],
  }),
  block("b-typography-16", {
    title: "Shell Command with Copy",
    description:
      "A terminal command snippet behind an unselectable $ prompt, scrolling sideways instead of truncating, with a Copy command button that copies only the command.",
    categories: ["typography-examples"],
    deps: ["button"],
  }),
  block("b-typography-17", {
    title: "Terminal Output",
    description:
      "What a shell command printed, as pre > samp: state, key and value columns aligned by the mono face, a failed row marked in words, and the exit code and duration in the caption.",
    categories: ["typography-examples"],
    deps: ["utils"],
  }),
  block("b-typography-18", {
    title: "Description List",
    description:
      "Facts as a dl with a label column a third wide and values that wrap onto quieter lines rather than clip, the lead fact heavier rather than colored.",
    categories: ["typography-examples"],
    deps: ["utils"],
  }),
  block("b-typography-19", {
    title: "Amounts",
    description:
      "Money set for scanning: dollars in full ink with muted cents, a refunded total struck through and muted with a screen-reader word, and order IDs whose digits alone are tabular.",
    categories: ["typography-examples"],
    deps: ["utils"],
  }),
  block("b-typography-20", {
    title: "Description List with Copy",
    description:
      "An order's contact facts as a description list where each value has its own copy button, a check on the one just used and a status line naming the field copied.",
    categories: ["typography-examples"],
    deps: ["button"],
  }),
  block("b-typography-21", {
    title: "Measured Clamp",
    description:
      "Guest reviews held to two lines, each offering More only when the clamp actually hides text, measured again as the column resizes; More expands the paragraph in place and turns into Less, focus kept.",
    categories: ["typography-examples"],
    deps: ["button", "utils"],
  }),
  block("b-typography-22", {
    title: "Suggested Edits",
    description:
      "A spec paragraph carrying four suggested edits as deleted and inserted words, each reviewed with Accept or Reject from a list under it, the header counting how many are resolved.",
    categories: ["typography-examples"],
    deps: ["button"],
  }),
  block("b-typography-23", {
    title: "Quote with Attribution",
    description:
      "A two-paragraph quotation in a figure: the blockquote keeps its paragraphs and a cite URL, and the caption outside it names the speaker, their role, the work's title in cite and a visible source link.",
    categories: ["typography-examples"],
    deps: [],
  }),
  block("b-typography-24", {
    title: "Footnotes",
    description:
      "A paragraph with numbered note references linking to a list of notes under a Notes heading, each note linking back to where it was cited, both targets clearing a sticky header.",
    categories: ["typography-examples"],
    deps: [],
  }),
  block("b-typography-25", {
    title: "Long Identifiers in Prose",
    description:
      "A file path, a URL and a commit hash inside running text, each breaking after slashes and dots or anywhere as a last resort, never clipped or cut with an ellipsis, and copied back exactly.",
    categories: ["typography-examples"],
    deps: [],
  }),
  block("b-typography-26", {
    title: "Localized Counts and Dates",
    description:
      "An activity list whose counts, plurals and times all come from Intl: a whole sentence per plural category and relative times that turn into a date after a week.",
    categories: ["typography-examples"],
    deps: [],
  }),
  block("b-typography-27", {
    title: "Highlighted Matches",
    description:
      "Help-article snippets with each match of the query in a mark that is heavier as well as tinted; typing filters and re-marks the list in place and a status line counts what matched.",
    categories: ["typography-examples"],
    deps: ["input"],
  }),
];
