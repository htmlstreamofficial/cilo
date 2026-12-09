import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

const PHOTO =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80";

// Each panel clips a full-width layer pinned to its own edge, so the separator
// works as a wipe. The library sets overflow:auto inline, hence the important class.
function ResizableCompare() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="@container aspect-video h-auto w-full max-w-xl overflow-hidden rounded-lg border"
    >
      <ResizablePanel
        defaultSize="50%"
        minSize="0%"
        className="relative overflow-hidden!"
      >
        <img
          src={PHOTO}
          alt="Before: the original photo in black and white"
          className="absolute inset-y-0 start-0 h-full w-[100cqw] max-w-none object-cover grayscale"
        />
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Before photo width" />
      <ResizablePanel
        defaultSize="50%"
        minSize="0%"
        className="relative overflow-hidden!"
      >
        <img
          src={PHOTO}
          alt="After: the photo in color"
          className="absolute inset-y-0 end-0 h-full w-[100cqw] max-w-none object-cover"
        />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

export { ResizableCompare };
