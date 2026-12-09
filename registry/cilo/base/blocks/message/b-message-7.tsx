import {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
} from "@/components/ui/attachment";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";

const PHOTOS = [
  { id: "photo-1497366754035-f200968a6e72", alt: "Workspace" },
  { id: "photo-1497215728101-856f4ea42174", alt: "Desk" },
  { id: "photo-1497366811353-6870744d04b2", alt: "Office" },
];

// Several attachments travel as one AttachmentGroup, aligned to the row's
// side like any other part of the message.
function MessageAttachmentGroup() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Message align="end">
        <MessageContent>
          <AttachmentGroup role="group" aria-label="3 photos" className="w-4/5">
            {PHOTOS.map((photo) => (
              <Attachment key={photo.id} orientation="vertical">
                <AttachmentMedia variant="image">
                  <img
                    src={`https://images.unsplash.com/${photo.id}?w=480&auto=format&fit=crop&q=80`}
                    alt={photo.alt}
                  />
                </AttachmentMedia>
              </Attachment>
            ))}
          </AttachmentGroup>
          <Bubble>
            <BubbleContent>
              Here are the brand photos. Can you add them to the deck?
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>
  );
}

export { MessageAttachmentGroup };
