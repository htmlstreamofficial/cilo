import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field, FieldLabel } from "@/components/ui/field";
import { FileUpload } from "@/components/ui/cilo/file-upload/file-upload";

const MB = 1024 * 1024;

// PDFs by extension and JPEG photos by type; the drop zone's hint spells both limits out.
const ACCEPT = ".pdf, image/jpeg";

function ScanField() {
  return (
    <Field>
      <FieldLabel id="claim-scans-label" htmlFor="claim-scans">
        Claim scans
      </FieldLabel>
      <FileUpload
        id="claim-scans"
        aria-labelledby="claim-scans-label"
        multiple
        accept={ACCEPT}
        maxSize={MB}
      />
    </Field>
  );
}

// Drops files on the zone as a drag from the desktop would, through the browser's DataTransfer.
function dropFiles(canvas: HTMLElement, files: File[]) {
  const zone = canvas.querySelector("[data-slot='file-upload-dropzone']");
  if (!zone) return;
  const transfer = new DataTransfer();
  for (const file of files) transfer.items.add(file);
  zone.dispatchEvent(
    new DragEvent("drop", {
      bubbles: true,
      cancelable: true,
      dataTransfer: transfer,
    }),
  );
}

const meta: Meta = {
  title: "Components/File Upload/Core/Validation",
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  name: "Size and Type",
  render: () => <ScanField />,
};

// Drops one file that passes and two that are refused, each kept as a row with its reason.
export const Refused: Story = {
  render: () => <ScanField />,
  play: ({ canvasElement }) => {
    dropFiles(canvasElement, [
      new File(["%PDF-1.7"], "claim-form.pdf", { type: "application/pdf" }),
      new File([new Uint8Array(Math.round(1.4 * MB))], "scan-hires.jpg", {
        type: "image/jpeg",
      }),
      new File(["heic"], "receipt.heic", { type: "image/heic" }),
    ]);
  },
};
