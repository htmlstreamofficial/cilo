import { Kbd } from "@/components/ui/kbd";

// <samp> inside a key marks on-screen input — a menu name — rather than a physical key.
function KbdWithSamp() {
  return (
    <p className="text-sm text-muted-foreground">
      Open the{" "}
      <Kbd>
        <samp>File</samp>
      </Kbd>{" "}
      menu
    </p>
  );
}

export { KbdWithSamp };
