"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";

export function TraceTurn() {
  return (
    <div className="w-full max-w-sm">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceTitle>Worked for 2m 4s, 1 command failed</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted className="flex flex-col gap-2">
          <Trace>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <IconPlaceholder
                      lucide="BrainIcon"
                      hugeicons="BrainIcon"
                      phosphor="BrainIcon"
                      tabler="IconBrain"
                      remixicon="RiBrainLine"
                    />
                  </TraceIcon>
                  <TraceTitle>Thought</TraceTitle>
                  <TraceDescription>12s</TraceDescription>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent className="whitespace-pre-wrap">
                I should check which package managers are installed before I
                scaffold anything.
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible defaultOpen>
              <TraceCollapsibleTrigger>
                <TraceLine status="error">
                  <TraceIcon>
                    <IconPlaceholder
                      lucide="TerminalIcon"
                      hugeicons="CommandLineIcon"
                      phosphor="TerminalIcon"
                      tabler="IconTerminal"
                      remixicon="RiTerminalLine"
                    />
                  </TraceIcon>
                  <TraceTitle>Ran 2 commands, 1 failed</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent keepMounted>
                <Trace>
                  <TraceLine>
                    <TraceIcon>
                      <IconPlaceholder
                        lucide="TerminalIcon"
                        hugeicons="CommandLineIcon"
                        phosphor="TerminalIcon"
                        tabler="IconTerminal"
                        remixicon="RiTerminalLine"
                      />
                    </TraceIcon>
                    <TraceTitle>Ran node --version</TraceTitle>
                  </TraceLine>
                  <TraceCollapsible>
                    <TraceCollapsibleTrigger>
                      <TraceLine status="error">
                        <TraceIcon>
                          <IconPlaceholder
                            lucide="TerminalIcon"
                            hugeicons="CommandLineIcon"
                            phosphor="TerminalIcon"
                            tabler="IconTerminal"
                            remixicon="RiTerminalLine"
                          />
                        </TraceIcon>
                        <TraceTitle>Failed to run pnpm --version</TraceTitle>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      <CodeBlock size="sm" variant="destructive">
                        <CodeBlockContent wrap className="max-h-64">
                          command not found: pnpm
                        </CodeBlockContent>
                      </CodeBlock>
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                </Trace>
              </TraceCollapsibleContent>
            </TraceCollapsible>
          </Trace>
          <p>Node is installed and pnpm is not. Reading the docs config.</p>
          <Trace>
            <a href="#turn">
              <TraceLine>
                <TraceIcon>
                  <IconPlaceholder
                    lucide="FileTextIcon"
                    hugeicons="File01Icon"
                    phosphor="FileTextIcon"
                    tabler="IconFileText"
                    remixicon="RiFileTextLine"
                  />
                </TraceIcon>
                <TraceTitle>Read apps/v4/lib/docs.ts</TraceTitle>
                <TraceIcon>
                  <IconPlaceholder
                    lucide="ChevronRightIcon"
                    hugeicons="ArrowRight01Icon"
                    phosphor="CaretRightIcon"
                    tabler="IconChevronRight"
                    remixicon="RiArrowRightSLine"
                  />
                </TraceIcon>
              </TraceLine>
            </a>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </div>
  );
}
