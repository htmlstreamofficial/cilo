import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const TRACE_BLOCKS = [
  block("b-trace-1", {
    title: "Trace Demo",
    description:
      "An agent turn replayed through useChat: a Thinking line, three runCommand tool calls whose output and error open in CodeBlocks, and a collapsible list of the sources it used.",
    categories: ["trace-examples"],
    deps: ["trace", "code-block", "message", "bubble", "button"],
    npm: ["ai", "@ai-sdk/react", "@shadcn/helpers"],
    shadcnExample: "TraceDemo",
    shadcnAdapted:
      "getMessageText inlined; focus returns to Replay after a run",
  }),
  block("b-trace-2", {
    title: "Trace Static",
    description:
      "A single static TraceLine with an icon and a title, the smallest trace.",
    categories: ["trace-examples"],
    deps: ["trace"],
    shadcnExample: "TraceStatic",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-3", {
    title: "Trace Status",
    description:
      "Four TraceLines in each status: done, error, running with a spinning loader, and pending.",
    categories: ["trace-examples"],
    deps: ["trace"],
    shadcnExample: "TraceStatus",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-4", {
    title: "Trace Description",
    description:
      "TraceLines with a trailing TraceDescription: a file's diff count, a command's duration and a search's result count.",
    categories: ["trace-examples"],
    deps: ["trace"],
    shadcnExample: "TraceDescriptionDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-5", {
    title: "Trace Collapsible",
    description:
      "A TraceCollapsible whose line opens a command's output in a small CodeBlock.",
    categories: ["trace-examples"],
    deps: ["trace", "code-block"],
    shadcnExample: "TraceCollapsibleDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-6", {
    title: "Trace Open",
    description:
      "One TraceCollapsible open by default with defaultOpen and one controlled through open and onOpenChange from an outside Button.",
    categories: ["trace-examples"],
    deps: ["trace", "code-block", "button"],
    shadcnExample: "TraceOpen",
  }),
  block("b-trace-7", {
    title: "Trace Link",
    description:
      "TraceLines wrapped in links: an in-app file with a chevron and an external page that opens in a new tab with an arrow.",
    categories: ["trace-examples"],
    deps: ["trace"],
    shadcnExample: "TraceLink",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-8", {
    title: "Trace Dialog",
    description:
      "A web-search TraceLine as a DialogTrigger whose Dialog lists the results used, each a link out.",
    categories: ["trace-examples"],
    deps: ["trace", "dialog"],
    shadcnExample: "TraceDialog",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-9", {
    title: "Trace Sheet",
    description:
      "An explored-files TraceLine as a SheetTrigger whose Sheet lists the files read.",
    categories: ["trace-examples"],
    deps: ["trace", "sheet"],
    shadcnExample: "TraceSheet",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-10", {
    title: "Trace Group",
    description:
      "One Trace grouping three steps of a run: a search, a file read and a command.",
    categories: ["trace-examples"],
    deps: ["trace"],
    shadcnExample: "TraceGroupDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-11", {
    title: "Trace Sources",
    description:
      "A Used 3 sources TraceCollapsible, open by default, holding a nested Trace of source links.",
    categories: ["trace-examples"],
    deps: ["trace"],
    shadcnExample: "TraceSources",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-12", {
    title: "Trace Steps",
    description:
      "A running parent TraceCollapsible holding nested steps: a search with Badge domains, a linked read and a running search with its query in a CodeBlock.",
    categories: ["trace-examples"],
    deps: ["trace", "code-block", "badge"],
    shadcnExample: "TraceSteps",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-13", {
    title: "Trace Commit",
    description:
      "A commit TraceCollapsible listing its changed files, each opening a Sheet with the file's diff drawn as added and removed CodeBlockLines.",
    categories: ["trace-examples"],
    deps: ["trace", "code-block", "sheet"],
    shadcnExample: "TraceCommit",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-14", {
    title: "Trace Turn",
    description:
      "A whole agent turn as one collapsible summary: a thought, a group of commands with one failure in a destructive CodeBlock, prose and a file read.",
    categories: ["trace-examples"],
    deps: ["trace", "code-block"],
    shadcnExample: "TraceTurn",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-trace-15", {
    title: "Trace Thinking",
    description:
      "Reasoning streamed through useChat into a Thinking TraceCollapsible that stays open while it runs, followed by the answer.",
    categories: ["trace-examples"],
    deps: ["trace", "message", "bubble", "button"],
    npm: ["ai", "@ai-sdk/react", "@shadcn/helpers"],
    shadcnExample: "TraceThinking",
    shadcnAdapted: "getMessageText inlined; focus returns to Reset after a run",
  }),
  block("b-trace-16", {
    title: "Trace Tool Calls",
    description:
      "Dynamic tool calls streamed through useChat, each a Running line that becomes a Ran or Failed to run collapsible with its output in a CodeBlock.",
    categories: ["trace-examples"],
    deps: ["trace", "code-block", "message", "bubble", "button"],
    npm: ["ai", "@ai-sdk/react", "@shadcn/helpers"],
    shadcnExample: "TraceToolCalls",
    shadcnAdapted: "getMessageText inlined; focus returns to Reset after a run",
  }),
];
