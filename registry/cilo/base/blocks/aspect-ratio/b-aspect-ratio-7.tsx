"use client";

import * as React from "react";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";

// The 3:1 slot keeps its shape empty, previewing or replaced; the preview's
// object URL is revoked by its owner here once replaced, removed or unmounted.
function CoverPhotoPicker() {
  const [cover, setCover] = React.useState<{ url: string; name: string }>();
  const [message, setMessage] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const chooseRef = React.useRef<HTMLButtonElement>(null);
  const hintId = React.useId();

  React.useEffect(() => {
    if (!cover) return;

    return () => URL.revokeObjectURL(cover.url);
  }, [cover]);

  function pick(file: File | undefined) {
    if (!file) return;
    setCover({ url: URL.createObjectURL(file), name: file.name });
    setMessage(`Cover set to ${file.name}`);
  }

  // Remove unmounts itself, so focus goes back to the choose button.
  function remove() {
    if (inputRef.current) inputRef.current.value = "";
    setCover(undefined);
    setMessage("Cover removed");
    chooseRef.current?.focus();
  }

  return (
    <section className="flex w-full max-w-md flex-col gap-2 text-sm">
      <h3 className="font-medium">Project cover</h3>
      <AspectRatio ratio={3} className="rounded-lg bg-muted">
        {cover ? (
          <img
            key={cover.url}
            src={cover.url}
            alt=""
            className="absolute inset-0 size-full rounded-lg object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            No cover yet
          </div>
        )}
      </AspectRatio>
      <input
        ref={inputRef}
        type="file"
        name="cover"
        accept="image/png,image/jpeg,image/webp"
        className="sr-only"
        tabIndex={-1}
        aria-label="Choose a cover photo"
        onChange={(event) => pick(event.target.files?.[0])}
      />
      <div className="flex items-center gap-2">
        <Button
          ref={chooseRef}
          type="button"
          variant="outline"
          size="sm"
          aria-describedby={hintId}
          onClick={() => inputRef.current?.click()}
        >
          {cover ? "Replace cover" : "Choose cover"}
        </Button>
        {cover && (
          <Button type="button" variant="ghost" size="sm" onClick={remove}>
            Remove
          </Button>
        )}
      </div>
      <p id={hintId} className="text-xs text-muted-foreground">
        PNG, JPG or WebP; shown at 3:1.
      </p>
      <p role="status" className="text-xs text-muted-foreground">
        {message}
      </p>
    </section>
  );
}

export { CoverPhotoPicker };
