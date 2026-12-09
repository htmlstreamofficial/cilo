"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";

type Item = {
  name: string;
  meta: string;
  icon?: React.ReactNode;
  src?: string;
};

const items: Item[] = [
  {
    name: "briefing-notes.pdf",
    meta: "PDF · 1.4 MB",
    icon: (
      <IconPlaceholder
        lucide="FileTextIcon"
        hugeicons="File01Icon"
        phosphor="FileTextIcon"
        tabler="IconFileText"
        remixicon="RiFileTextLine"
      />
    ),
  },
  {
    name: "workspace.png",
    meta: "PNG · 820 KB",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
  },
  {
    name: "customers.csv",
    meta: "CSV · 18 KB",
    icon: (
      <IconPlaceholder
        lucide="TableIcon"
        hugeicons="Table01Icon"
        phosphor="TableIcon"
        tabler="IconTable"
        remixicon="RiTableLine"
      />
    ),
  },
  {
    name: "renderer.tsx",
    meta: "TSX · 12 KB",
    icon: (
      <IconPlaceholder
        lucide="FileCodeIcon"
        hugeicons="SourceCodeIcon"
        phosphor="FileCodeIcon"
        tabler="IconFileCode"
        remixicon="RiFileCodeLine"
      />
    ),
  },
];

function AttachmentGroupDemo() {
  return (
    <div className="mx-auto w-full max-w-sm py-12">
      <AttachmentGroup className="w-full">
        {items.map((item) => {
          return (
            <Attachment key={item.name} className="w-64">
              {item.src ? (
                <AttachmentMedia variant="image">
                  <img src={item.src} alt={item.name} />
                </AttachmentMedia>
              ) : item.icon ? (
                <AttachmentMedia>{item.icon}</AttachmentMedia>
              ) : null}
              <AttachmentContent>
                <AttachmentTitle>{item.name}</AttachmentTitle>
                <AttachmentDescription>{item.meta}</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label={`Remove ${item.name}`}>
                  <IconPlaceholder
                    lucide="XIcon"
                    hugeicons="Cancel01Icon"
                    phosphor="XIcon"
                    tabler="IconX"
                    remixicon="RiCloseLine"
                  />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          );
        })}
      </AttachmentGroup>
    </div>
  );
}

export { AttachmentGroupDemo };
