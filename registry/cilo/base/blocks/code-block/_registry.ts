import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const CODE_BLOCK_BLOCKS = [
  block("b-code-block-1", {
    title: "Code Block",
    description:
      "A highlighted route file in a CodeBlock with a CodeBlockHeader title, wrap, download and copy actions, line numbers and five highlighted lines.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code", "button"],
    shadcnExample: "CodeBlockDemo",
  }),
  block("b-code-block-2", {
    title: "Code Block Basic",
    description:
      "Build output passed as a plain string to CodeBlockContent, with no header and no highlighting.",
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockBasic",
  }),
  block("b-code-block-3", {
    title: "Code Block Header",
    description:
      "A CodeBlockHeader with an icon CodeBlockTitle and a CodeBlockCopyButton that copies only the command, not its output.",
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockHeaderExample",
  }),
  block("b-code-block-4", {
    title: "Code Block Actions",
    description:
      "CodeBlockActions holding a pressed wrap toggle, a download Button and the copy button beside the terminal title.",
    categories: ["code-block-examples"],
    deps: ["code-block", "button"],
    shadcnExample: "CodeBlockActionsExample",
  }),
  block("b-code-block-5", {
    title: "Code Block Floating Actions",
    description:
      "CodeBlockActions placed without a header, so the copy button floats over the top corner of the content.",
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockFloatingActions",
  }),
  block("b-code-block-6", {
    title: "Code Block Line Numbers",
    description:
      "lineNumbers on CodeBlockContent numbers each line of a package.json in a gutter.",
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockLineNumbers",
  }),
  block("b-code-block-7", {
    title: "Code Block Start Line",
    description:
      "startLine={995} begins the line-number gutter mid-file for an excerpt of a highlighted page component.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code"],
    shadcnExample: "CodeBlockStartLine",
  }),
  block("b-code-block-8", {
    title: "Code Block Wrap",
    description:
      "The same long error line twice: scrolled sideways by default, and broken across lines with wrap.",
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockWrap",
  }),
  block("b-code-block-9", {
    title: "Code Block Highlighted Lines",
    description:
      'CodeBlockLine variant="highlighted" marks two lines of a config file by their index.',
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockHighlightedLines",
  }),
  block("b-code-block-10", {
    title: "Code Block Diff",
    description:
      "A patch split into CodeBlockLines whose added and removed variants come from each line's + or - marker.",
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockDiff",
  }),
  block("b-code-block-11", {
    title: "Code Block Height",
    description:
      "Forty log lines capped at max-h-48 with a scroll fade, so the block scrolls inside a fixed height.",
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockHeight",
  }),
  block("b-code-block-12", {
    title: "Code Block Show More",
    description:
      "A long component clipped to max-h-64 until a Show more button in the CodeBlockFooter expands it to full height.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code", "button"],
    shadcnExample: "CodeBlockShowMore",
  }),
  block("b-code-block-13", {
    title: "Code Block Show More Scroll",
    description:
      "Show more lifts the clip from max-h-64 to a scrollable max-h-96 instead of the full height.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code", "button"],
    shadcnExample: "CodeBlockShowMoreScroll",
  }),
  block("b-code-block-14", {
    title: "Code Block Size",
    description:
      'The default CodeBlock above size="sm", which tightens the header and the text.',
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockSize",
  }),
  block("b-code-block-15", {
    title: "Code Block Destructive",
    description:
      'variant="destructive" tints a CodeBlock holding a stack trace in the destructive color.',
    categories: ["code-block-examples"],
    deps: ["code-block"],
    shadcnExample: "CodeBlockDestructive",
  }),
  block("b-code-block-16", {
    title: "Code Block Trace",
    description:
      "Small CodeBlocks inside TraceCollapsible rows show each command's output, the failed one in the destructive variant.",
    categories: ["code-block-examples"],
    deps: ["code-block", "trace"],
    shadcnExample: "CodeBlockTrace",
  }),
  block("b-code-block-17", {
    title: "Code Block Tabs",
    description:
      "Tabs switch between three files, each a CodeBlock highlighted in its own language with its own copy value.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code", "tabs"],
    shadcnExample: "CodeBlockTabs",
  }),
  block("b-code-block-18", {
    title: "Code Block Chat",
    description:
      "An assistant Message answers a question Bubble with a highlighted CodeBlock between two lines of text.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code", "message", "bubble"],
    shadcnExample: "CodeBlockChat",
  }),
  block("b-code-block-19", {
    title: "Code Block Typeset",
    description:
      "A CodeBlock inside typeset prose, between a heading and paragraphs with inline code.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code"],
    shadcnExample: "CodeBlockTypeset",
    docs: "The prose is styled by shadcn/typeset, a CSS file you own: copy typeset.css from https://ui.shadcn.com/docs/typeset next to your main CSS and import it after tailwindcss.",
  }),
  block("b-code-block-20", {
    title: "Code Block Highlighting",
    description:
      "useHighlightedCode turns a tool's JSON output into highlighted lines for CodeBlockLine.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code"],
    shadcnExample: "CodeBlockHighlighting",
  }),
  block("b-code-block-21", {
    title: "Code Block Languages",
    description:
      "CSS, Python and an unknown language highlighted by the same hook; the unknown one renders as plain text.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code"],
    shadcnExample: "CodeBlockLanguages",
  }),
  block("b-code-block-22", {
    title: "Code Block ANSI",
    description:
      'Terminal output with ANSI escape codes colored by the "ansi" language, while the copy button copies it with the codes stripped.',
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code"],
    shadcnExample: "CodeBlockAnsi",
  }),
  block("b-code-block-23", {
    title: "Code Block Streaming",
    description:
      "Five code blocks that Replay streams in a few characters at a time, highlighted as they grow, with each copy button disabled until its code is complete.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code", "button"],
    shadcnExample: "CodeBlockStreaming",
    shadcnAdapted: "constant offsets indexed with !",
  }),
  block("b-code-block-24", {
    title: "Code Block Markdown",
    description:
      "A streamed markdown answer rendered by Streamdown, whose fenced code becomes a highlighted CodeBlock with a copy button and whose inline code stays a muted span, with a Replay button.",
    categories: ["code-block-examples"],
    deps: ["code-block", "use-highlighted-code", "message", "bubble", "button"],
    npm: ["ai", "@ai-sdk/react", "@shadcn/helpers", "streamdown"],
    shadcnExample: "CodeBlockMarkdown",
    shadcnAdapted:
      "getMessageText inlined, node prop renamed _node, focus back on Replay",
    docs: 'Streamdown styles its output with Tailwind classes from its own package: add @source "<path to>/node_modules/streamdown/dist/*.js"; to your main CSS, as shadcn\'s site does.',
  }),
];
