import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  FileUpload,
  FileUploadClear,
  FileUploadList,
  FileUploadTrigger,
  useFileUpload,
  useFileUploadPreview,
} from "@/components/ui/cilo/file-upload/file-upload";
import type { FileUploadLabelsInput } from "@/components/ui/cilo/file-upload/file-upload";

const PHOTO_LABELS: FileUploadLabelsInput = { list: "Profile photo" };

// A pointer shortcut drawn first, after the buttons in the DOM, that never takes focus: Upload
// photo, the first Trigger, is the keyboard and screen reader path. It shows the kept photo.
function PhotoCircle() {
  const { entries } = useFileUpload();
  const photo = entries.find((entry) => entry.status !== "error");
  const src = useFileUploadPreview(photo);

  return (
    <FileUploadTrigger
      aria-hidden="true"
      tabIndex={-1}
      onMouseDown={(event) => event.preventDefault()}
      render={
        <Button
          variant="outline"
          size="icon-lg"
          className="order-first size-20 rounded-full"
        />
      }
    >
      <Avatar className="size-full">
        <AvatarImage src={src} alt="" />
        <AvatarFallback>
          <IconPlaceholder
            lucide="UserIcon"
            hugeicons="UserIcon"
            phosphor="UserIcon"
            tabler="IconUser"
            remixicon="RiUserLine"
          />
        </AvatarFallback>
      </Avatar>
    </FileUploadTrigger>
  );
}

// One photo at a time: a valid pick replaces it and shows in the circle, a refused one stays
// beside it with the reason, and Delete clears both.
function ProfilePhoto() {
  return (
    <Field>
      <FieldLabel id="profile-photo-label" htmlFor="profile-photo">
        Profile photo
      </FieldLabel>
      <FileUpload
        id="profile-photo"
        aria-labelledby="profile-photo-label"
        aria-describedby="profile-photo-hint"
        accept="image/*"
        labels={PHOTO_LABELS}
      >
        <div className="flex items-center gap-4">
          <div className="flex min-w-0 flex-col items-start gap-2">
            <div className="flex flex-wrap gap-2">
              <FileUploadTrigger size="sm">Upload photo</FileUploadTrigger>
              <FileUploadClear size="sm" aria-label="Delete photo">
                Delete
              </FileUploadClear>
            </div>
            <FieldDescription id="profile-photo-hint">
              Any image; a square one works best.
            </FieldDescription>
          </div>
          <PhotoCircle />
        </div>
        <FileUploadList />
      </FileUpload>
    </Field>
  );
}

const meta: Meta = {
  title: "Components/File Upload/Core/Single Image",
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
  name: "Profile Photo",
  render: () => <ProfilePhoto />,
};
