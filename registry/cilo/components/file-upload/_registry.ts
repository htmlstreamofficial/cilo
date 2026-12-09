import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The file upload's core, one item: the field, its rows and their actions share one state.
export const FILE_UPLOAD_COMPONENT = [
  component("file-upload", {
    title: "File Upload",
    description:
      "The file upload component's core: a file field with a drop zone, a Choose files button and a row per file with its preview, type, size and count checks, upload progress, cancel and retry.",
    files: ["file-upload.tsx"],
    deps: ["attachment", "button", "empty", "progress", "spinner", "utils"],
    npm: ["@base-ui/react"],
  }),
];
