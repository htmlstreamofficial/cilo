"use client";

import * as React from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";

const COVER = "https://avatar.vercel.sh/studio-cover";

// The avatar crosses from the cover into the body, which keeps room for it; a
// cover that fails leaves a plain band of the same height, so nothing moves.
function CoverAvatarCard() {
  const [coverFailed, setCoverFailed] = React.useState(false);

  return (
    <Card className="w-full max-w-xs pt-0">
      <div className="h-24 bg-muted">
        {!coverFailed && (
          <img
            src={COVER}
            alt=""
            className="size-full object-cover"
            onError={() => setCoverFailed(true)}
          />
        )}
      </div>
      <CardContent>
        <div className="flex flex-col gap-3">
          <div className="-mt-12 w-fit rounded-full bg-card p-1">
            <Avatar size="lg">
              <AvatarImage
                src="https://avatar.vercel.sh/ines"
                alt="Ines Moreau"
              />
              <AvatarFallback>IM</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex flex-col gap-1">
            <CardTitle>Ines Moreau</CardTitle>
            <CardDescription>Studio lead · Lyon</CardDescription>
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Message</Button>
        <a
          href="#work"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          View work
        </a>
      </CardFooter>
    </Card>
  );
}

export { CoverAvatarCard };
