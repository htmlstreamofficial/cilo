import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

// Inside a modal dialog the card stacks above it; Escape closes the card
// first and only a second Escape closes the dialog.
function DialogHoverCard() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Open Dialog
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hover Card Example</DialogTitle>
          <DialogDescription>
            Hover over the button below to see the hover card.
          </DialogDescription>
        </DialogHeader>
        <HoverCard>
          <HoverCardTrigger
            delay={100}
            closeDelay={100}
            render={<Button variant="outline" className="w-fit" />}
          >
            Hover me
          </HoverCardTrigger>
          <HoverCardContent>
            <div className="flex flex-col gap-1.5">
              <h4 className="font-medium">Hover Card</h4>
              <p>
                This hover card appears inside a dialog. Hover over the button
                to see it.
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>
      </DialogContent>
    </Dialog>
  );
}

export { DialogHoverCard };
