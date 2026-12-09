"use client";

import * as React from "react";
import { PreviewCard } from "@base-ui/react/preview-card";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Skeleton } from "@/components/ui/skeleton";

type Article = {
  title: string;
  site: string;
  href: string;
};

type Summary =
  | { status: "loading" }
  | { status: "ready"; text: string }
  | { status: "failed" };

const ARTICLES: Article[] = [
  {
    title: "Designing for slow networks",
    site: "blog.example.com",
    href: "https://blog.example.com/slow-networks",
  },
  {
    title: "Why previews should never block a link",
    site: "notes.example.org",
    href: "https://notes.example.org/previews",
  },
  {
    title: "Measuring hover intent",
    site: "research.example.net",
    href: "https://research.example.net/hover-intent",
  },
];

const SUMMARIES: Record<string, string> = {
  "https://blog.example.com/slow-networks":
    "Show what you already know first, then fill in the rest as it arrives.",
  "https://notes.example.org/previews":
    "A preview helps someone decide; the link itself must work without it.",
};

// Stands in for a real request: the third article's summary never loads.
function fetchSummary(href: string) {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      const text = SUMMARIES[href];
      if (text) resolve(text);
      else reject(new Error("Summary unavailable"));
    }, 800);
  });
}

// Mounted per open card; each answer is stored under its own link, so a slow
// answer for the previous article can never land under the current title.
function ArticlePreview({
  article,
  summary,
  onLoad,
}: {
  article: Article;
  summary: Summary | undefined;
  onLoad: (href: string, summary: Summary) => void;
}) {
  const needsLoad = summary?.status !== "ready";

  React.useEffect(() => {
    if (!needsLoad) return;
    onLoad(article.href, { status: "loading" });
    fetchSummary(article.href).then(
      (text) => onLoad(article.href, { status: "ready", text }),
      () => onLoad(article.href, { status: "failed" }),
    );
  }, [article.href, needsLoad, onLoad]);

  return (
    <HoverCardContent className="w-72">
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-0.5">
          <p className="font-semibold">{article.title}</p>
          <p className="text-xs text-muted-foreground">{article.site}</p>
        </div>
        {summary?.status === "ready" ? (
          <p className="text-sm">{summary.text}</p>
        ) : null}
        {summary?.status === "loading" ? (
          <div className="flex flex-col gap-1.5">
            <span className="sr-only">Loading summary</span>
            <Skeleton aria-hidden className="h-2 rounded-full" />
            <Skeleton aria-hidden className="h-2 w-2/3 rounded-full" />
          </div>
        ) : null}
      </div>
    </HoverCardContent>
  );
}

// A failed summary only shortens the card: title and site stay, and the link
// still goes to the article.
function AsyncLinkPreviewHoverCard() {
  const [handle] = React.useState(() => PreviewCard.createHandle<Article>());
  const [summaries, setSummaries] = React.useState<Record<string, Summary>>({});
  const onLoad = React.useCallback((href: string, summary: Summary) => {
    setSummaries((current) => ({ ...current, [href]: summary }));
  }, []);

  return (
    <>
      <ul className="flex flex-col gap-2 text-sm">
        {ARTICLES.map((article) => (
          <li key={article.href}>
            <HoverCardTrigger
              handle={handle}
              payload={article}
              delay={300}
              render={
                <a
                  href={article.href}
                  className="font-medium underline underline-offset-4"
                />
              }
            >
              {article.title}
            </HoverCardTrigger>
          </li>
        ))}
      </ul>
      <HoverCard handle={handle}>
        {({ payload }) => {
          // The stock HoverCard wrapper types its payload as unknown.
          const article = payload as Article | undefined;

          return article ? (
            <ArticlePreview
              key={article.href}
              article={article}
              summary={summaries[article.href]}
              onLoad={onLoad}
            />
          ) : null;
        }}
      </HoverCard>
    </>
  );
}

export { AsyncLinkPreviewHoverCard };
