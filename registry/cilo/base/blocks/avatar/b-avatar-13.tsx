"use client";

import * as React from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";

// The picked image previews through an object URL that is revoked once it is
// replaced, removed or unmounted; the input keeps the file for a form to submit.
function AvatarUpload() {
  const [photo, setPhoto] = React.useState<{ url: string; name: string }>();
  const [message, setMessage] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const uploadRef = React.useRef<HTMLButtonElement>(null);
  const hintId = React.useId();

  React.useEffect(() => {
    if (!photo) return;

    return () => URL.revokeObjectURL(photo.url);
  }, [photo]);

  function pick(file: File | undefined) {
    if (!file) return;
    setPhoto({ url: URL.createObjectURL(file), name: file.name });
    setMessage(`Selected ${file.name}`);
  }

  // The Remove button unmounts, so focus goes back to the upload button.
  function remove() {
    if (inputRef.current) inputRef.current.value = "";
    setPhoto(undefined);
    setMessage("Photo removed, initials shown");
    uploadRef.current?.focus();
  }

  return (
    <FieldSet>
      <FieldLegend variant="label">Profile photo</FieldLegend>
      <FieldDescription id={hintId}>
        PNG, JPG or WebP. A square image works best.
      </FieldDescription>
      <div className="flex items-center gap-4">
        <Avatar size="lg" aria-hidden="true">
          {photo && <AvatarImage key={photo.url} src={photo.url} alt="" />}
          <AvatarFallback>AR</AvatarFallback>
        </Avatar>
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            name="photo"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            tabIndex={-1}
            aria-label="Choose a profile photo"
            onChange={(event) => pick(event.target.files?.[0])}
          />
          <Button
            ref={uploadRef}
            type="button"
            variant="outline"
            size="sm"
            aria-describedby={hintId}
            onClick={() => inputRef.current?.click()}
          >
            {photo ? "Change photo" : "Upload photo"}
          </Button>
          {photo && (
            <Button type="button" variant="ghost" size="sm" onClick={remove}>
              Remove photo
            </Button>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-muted-foreground">
        {message}
      </p>
    </FieldSet>
  );
}

export { AvatarUpload };
