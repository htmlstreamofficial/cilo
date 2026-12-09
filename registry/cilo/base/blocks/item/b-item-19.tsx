"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

// The second photo's address is broken on purpose, to show the fallback.
const RECIPES = [
  {
    id: "leek-tart",
    title: "Charred leek tart",
    detail: "45 min · serves 4",
    photo: "https://avatar.vercel.sh/charred-leek-tart",
  },
  {
    id: "miso-squash",
    title: "Miso glazed squash",
    detail: "30 min · serves 2",
    photo: "data:image/jpeg;base64,",
  },
  {
    id: "butter-rice",
    title: "Brown butter rice",
    detail: "20 min · serves 4",
  },
];

// The photo slot keeps its size while loading, failing or empty, so every title
// starts at the same edge; a failed photo shows a neutral mark, not a made-up one.
function ThumbnailFallbackItems() {
  const [failed, setFailed] = React.useState<Set<string>>(new Set());

  return (
    <ItemGroup className="max-w-sm" aria-label="Recipes">
      {RECIPES.map((recipe) => (
        <Item key={recipe.id} variant="outline" role="listitem">
          <ItemMedia variant="image" aria-hidden="true">
            {recipe.photo && !failed.has(recipe.id) ? (
              <img
                src={recipe.photo}
                alt=""
                width={40}
                height={40}
                className="object-cover"
                onError={() =>
                  setFailed((current) => new Set(current).add(recipe.id))
                }
              />
            ) : recipe.photo ? (
              <span className="flex size-full items-center justify-center bg-muted text-muted-foreground">
                <IconPlaceholder
                  lucide="ImageIcon"
                  hugeicons="Image01Icon"
                  phosphor="ImageIcon"
                  tabler="IconPhoto"
                  remixicon="RiImageLine"
                  className="size-4"
                />
              </span>
            ) : null}
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{recipe.title}</ItemTitle>
            <ItemDescription>{recipe.detail}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}

export { ThumbnailFallbackItems };
