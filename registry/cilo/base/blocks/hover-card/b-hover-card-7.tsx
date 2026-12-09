"use client";

import * as React from "react";
import { PreviewCard } from "@base-ui/react/preview-card";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

type Project = {
  title: string;
  updated: string;
  files: number;
  href: string;
  image: string;
};

const PROJECTS: Project[] = [
  {
    title: "Harbor district redesign",
    updated: "Updated Oct 9",
    files: 24,
    href: "https://example.com/projects/harbor-district",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
  },
  {
    title: "North campus fit-out",
    updated: "Updated Sep 28",
    files: 11,
    href: "https://example.com/projects/north-campus",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80",
  },
  {
    title: "Studio loft refresh",
    updated: "Updated Sep 14",
    files: 7,
    href: "https://example.com/projects/studio-loft",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80",
  },
];

// Each thumbnail is a link named by its image's alt text, the project title;
// the whole thumbnail is the target.
function ImageLinkHoverCard() {
  const [handle] = React.useState(() => PreviewCard.createHandle<Project>());

  return (
    <>
      <ul className="flex gap-2">
        {PROJECTS.map((project) => (
          <li key={project.href}>
            <HoverCardTrigger
              handle={handle}
              payload={project}
              delay={300}
              render={
                <a
                  href={project.href}
                  className="block overflow-hidden rounded-md"
                />
              }
            >
              <img
                src={project.image}
                alt={project.title}
                className="aspect-video w-24 object-cover"
              />
            </HoverCardTrigger>
          </li>
        ))}
      </ul>
      <HoverCard handle={handle}>
        {({ payload }) => {
          // The stock HoverCard wrapper types its payload as unknown.
          const project = payload as Project | undefined;

          return project ? (
            <HoverCardContent className="w-72">
              <div className="flex flex-col gap-2">
                <img
                  src={project.image}
                  alt=""
                  className="aspect-video w-full rounded-md object-cover"
                />
                <div className="flex flex-col gap-0.5">
                  <p className="font-semibold">{project.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {project.updated} · {project.files}{" "}
                    {project.files === 1 ? "file" : "files"}
                  </p>
                </div>
              </div>
            </HoverCardContent>
          ) : null;
        }}
      </HoverCard>
    </>
  );
}

export { ImageLinkHoverCard };
