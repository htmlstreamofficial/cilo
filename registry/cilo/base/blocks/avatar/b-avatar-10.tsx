import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// The fallback waits 600ms, so a quick photo never flashes initials first;
// when it shows, the initials are visual and the full name stays for readers.
function DelayedFallbackAvatar() {
  return (
    <Avatar size="lg">
      <AvatarImage
        src="https://images.unsplash.com/photo-1485206412256-701ccc5b93ca?w=96&h=96&dpr=2&q=80"
        alt="Nick Johnson"
      />
      <AvatarFallback delay={600}>
        <span aria-hidden="true">NJ</span>
        <span className="sr-only">Nick Johnson</span>
      </AvatarFallback>
    </Avatar>
  );
}

export { DelayedFallbackAvatar };
