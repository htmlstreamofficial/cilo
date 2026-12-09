import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AttachmentActions,
  AttachmentContent,
} from "@/components/ui/attachment";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDescription,
  FileUploadItemName,
  FileUploadItemPreview,
  FileUploadItemRemove,
  FileUploadItemReplace,
  FileUploadList,
} from "@/components/ui/cilo/file-upload/file-upload";
import type { FileUploadLabelsInput } from "@/components/ui/cilo/file-upload/file-upload";

const GALLERY_LABELS: FileUploadLabelsInput = {
  dropzone: "Drop photos here",
  choose: "Choose photos",
  list: "Photos",
};

const SAMPLE_PHOTOS = [
  { name: "north-wall.png", hue: 24 },
  { name: "roof-detail.png", hue: 196 },
  { name: "site-entrance.png", hue: 128 },
];

const SAMPLE_SIZE = 96;

// Each photo a stock vertical Attachment tile, its picture named by alt; the list wraps them.
function SitePhotos() {
  return (
    <Field>
      <FieldLabel id="site-photos-label" htmlFor="site-photos">
        Site photos
      </FieldLabel>
      <FileUpload
        id="site-photos"
        aria-labelledby="site-photos-label"
        multiple
        accept="image/*"
        labels={GALLERY_LABELS}
      >
        <FileUploadDropzone />
        <FileUploadList className="flex-row flex-wrap">
          {(entry) => (
            <FileUploadItem entry={entry} orientation="vertical">
              <FileUploadItemPreview alt={entry.name} />
              <AttachmentContent>
                <FileUploadItemName />
                <FileUploadItemDescription />
              </AttachmentContent>
              <AttachmentActions>
                <FileUploadItemReplace />
                <FileUploadItemRemove />
              </AttachmentActions>
            </FileUploadItem>
          )}
        </FileUploadList>
      </FileUpload>
    </Field>
  );
}

// Paints a plain square PNG, so the tiles show real pictures with no image files in the repo.
async function samplePhoto(name: string, hue: number) {
  const canvas = document.createElement("canvas");
  canvas.width = SAMPLE_SIZE;
  canvas.height = SAMPLE_SIZE;
  const context = canvas.getContext("2d");
  if (context) {
    context.fillStyle = `hsl(${hue} 40% 55%)`;
    context.fillRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
  }
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png"),
  );

  return new File([blob ?? ""], name, { type: "image/png" });
}

const meta: Meta = {
  title: "Components/File Upload/Core/Gallery",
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
  name: "Image Tiles",
  render: () => <SitePhotos />,
  play: async ({ canvasElement }) => {
    const zone = canvasElement.querySelector(
      "[data-slot='file-upload-dropzone']",
    );
    if (!zone) return;
    const transfer = new DataTransfer();
    for (const { name, hue } of SAMPLE_PHOTOS) {
      transfer.items.add(await samplePhoto(name, hue));
    }
    zone.dispatchEvent(
      new DragEvent("drop", {
        bubbles: true,
        cancelable: true,
        dataTransfer: transfer,
      }),
    );
  },
};

export const NoPhotos: Story = {
  name: "No Photos",
  render: () => <SitePhotos />,
};
