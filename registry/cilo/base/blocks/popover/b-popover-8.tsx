"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const FORMATS = [
  { value: "csv", label: "CSV" },
  { value: "xlsx", label: "Excel" },
  { value: "pdf", label: "PDF" },
];

// The format is a setting of the download, not a draft: it lives outside the
// popup, so the next opening keeps it, and the button says what it will produce.
function ExportPopover() {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [format, setFormat] = React.useState("csv");
  const [status, setStatus] = React.useState("");
  const current = FORMATS.find((f) => f.value === format)!;

  return (
    <div className="flex flex-col items-start gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" />}>
          <IconPlaceholder
            lucide="DownloadIcon"
            hugeicons="Download01Icon"
            phosphor="DownloadSimpleIcon"
            tabler="IconDownload"
            remixicon="RiDownloadLine"
            data-icon="inline-start"
          />
          Download report
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverHeader>
            <PopoverTitle>Export report</PopoverTitle>
            <PopoverDescription>
              The format is kept for next time.
            </PopoverDescription>
          </PopoverHeader>
          <FieldSet>
            <FieldLegend variant="label">Format</FieldLegend>
            <RadioGroup
              value={format}
              onValueChange={(value) => setFormat(value as string)}
            >
              {FORMATS.map((f) => (
                <Field key={f.value} orientation="horizontal">
                  <RadioGroupItem value={f.value} id={`${id}-${f.value}`} />
                  <FieldLabel
                    htmlFor={`${id}-${f.value}`}
                    className="font-normal"
                  >
                    {f.label}
                  </FieldLabel>
                </Field>
              ))}
            </RadioGroup>
          </FieldSet>
          <Button
            onClick={() => {
              setStatus(`Downloaded report.${format}`);
              setOpen(false);
            }}
          >
            Download {current.label}
          </Button>
        </PopoverContent>
      </Popover>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { ExportPopover };
