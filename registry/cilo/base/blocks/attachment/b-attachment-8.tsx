import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";

// An image shows itself instead of a kind icon: the tile crops the photo to
// the same square; the title already says the name, so the alt stays empty.
function ImageAttachment() {
  return (
    <Attachment>
      <AttachmentMedia variant="image">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=160&h=160&dpr=2&q=80"
          alt=""
        />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>mountain-sunrise.jpg</AttachmentTitle>
        <AttachmentDescription>
          JPG · 4000 × 2667 · 3.1 MB
        </AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  );
}

export { ImageAttachment };
