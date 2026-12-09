import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  FileUpload,
  FileUploadTrigger,
  useFileUpload,
} from "@/components/ui/cilo/file-upload/file-upload";
import type { FileUploadLabelsInput } from "@/components/ui/cilo/file-upload/file-upload";

const INPUT_LABELS: FileUploadLabelsInput = { choose: "Choose file" };

const NOTHING_CHOSEN = "No file chosen";

// The chosen file's name beside the Trigger, read off the hook, and describing the Trigger.
function ChosenFile() {
  const { entries } = useFileUpload();
  const nameId = React.useId();

  return (
    <ButtonGroup className="w-full">
      <FileUploadTrigger aria-describedby={nameId} />
      <ButtonGroupText id={nameId} className="min-w-0 flex-1">
        <span className="truncate">{entries[0]?.name ?? NOTHING_CHOSEN}</span>
      </ButtonGroupText>
    </ButtonGroup>
  );
}

// Selection only: the field holds one file and a native submit posts it under the field's name.
function ResumeForm() {
  const [sent, setSent] = React.useState("");

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const posted = new FormData(event.currentTarget)
          .getAll("resume")
          .filter(
            (value): value is File =>
              typeof value !== "string" && value.size > 0,
          );
        setSent(
          posted.length > 0
            ? `Sent ${posted.map((value) => value.name).join(", ")}`
            : "Sent with no file",
        );
      }}
    >
      <Field>
        <FieldLabel id="resume-label" htmlFor="resume">
          Resume
        </FieldLabel>
        <FileUpload
          id="resume"
          name="resume"
          aria-labelledby="resume-label"
          aria-describedby="resume-hint"
          labels={INPUT_LABELS}
        >
          <ChosenFile />
        </FileUpload>
        <FieldDescription id="resume-hint">
          One file, sent with the application.
        </FieldDescription>
      </Field>
      <Button type="submit" className="self-start">
        Send application
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {sent}
      </p>
    </form>
  );
}

const meta: Meta = {
  title: "Components/File Upload/Core/Input",
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  name: "Input Style",
  render: () => <ResumeForm />,
};
