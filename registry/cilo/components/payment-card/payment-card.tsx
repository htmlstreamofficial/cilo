import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

type PaymentCardTone = "navy" | "sea" | "plum" | "slate" | "rust";

type PaymentCardSize = "default" | "sm";

type PaymentCardInk = "light" | "dark";

type PaymentCardProps = Omit<React.ComponentProps<"div">, "color"> & {
  size?: PaymentCardSize;
  tone?: PaymentCardTone;
  color?: string;
  ink?: PaymentCardInk;
  blank?: boolean;
};

type PaymentCardNumberProps = React.ComponentProps<"span"> & {
  last4?: string;
};

type PaymentCardHolderProps = React.ComponentProps<"span">;

type PaymentCardExpiryProps = React.ComponentProps<"span">;

type PaymentCardBrandProps = React.ComponentProps<"span">;

const TONES: readonly string[] = ["navy", "sea", "plum", "slate", "rust"];

// The words the card writes until it is given its own.
const PAYMENT_CARD_LABELS = {
  holder: "Name on card",
  expiry: "MM/YY",
} as const;

// The card as an object: its own radii and tones, read by every layer through custom properties. A custom
// colour sets the ground in style; its glow and quiet are derived from it by relative colour.
const paymentCardVariants = cva(
  "group/payment-card relative overflow-hidden rounded-(--payment-card-radius) transition-colors duration-200 ease-out motion-reduce:transition-none forced-colors:outline-1",
  {
    variants: {
      size: {
        default:
          "@container aspect-856/540 w-full ring-foreground/10 [--payment-card-chip-radius:14.58%_/_19.44%] [--payment-card-radius:0.875rem] data-[ink=dark]:ring-1 dark:ring-foreground/15 dark:not-data-blank:ring-1",
        sm: "h-6.5 w-10 shrink-0 [--payment-card-chip-radius:18.75%_/_25%] [--payment-card-radius:8.75%_/_13.46%]",
      },
      tone: {
        navy: "[--payment-card-glow:var(--payment-card-navy-glow)] [--payment-card-ground:var(--payment-card-navy)] [--payment-card-quiet:var(--payment-card-navy-quiet)]",
        sea: "[--payment-card-glow:var(--payment-card-sea-glow)] [--payment-card-ground:var(--payment-card-sea)] [--payment-card-quiet:var(--payment-card-sea-quiet)]",
        plum: "[--payment-card-glow:var(--payment-card-plum-glow)] [--payment-card-ground:var(--payment-card-plum)] [--payment-card-quiet:var(--payment-card-plum-quiet)]",
        slate:
          "[--payment-card-glow:var(--payment-card-slate-glow)] [--payment-card-ground:var(--payment-card-slate)] [--payment-card-quiet:var(--payment-card-slate-quiet)]",
        rust: "[--payment-card-glow:var(--payment-card-rust-glow)] [--payment-card-ground:var(--payment-card-rust)] [--payment-card-quiet:var(--payment-card-rust-quiet)]",
        custom:
          "[--payment-card-glow:oklch(from_var(--payment-card-ground)_calc(l+0.06)_calc(c*1.2)_h)] [--payment-card-quiet:oklch(from_var(--payment-card-ground)_calc(l*0.38+0.59)_calc(c*0.8)_h)]",
      },
      blank: {
        true: "bg-transparent outline -outline-offset-1 outline-foreground/42 outline-dashed dark:outline-foreground/33",
        false: "bg-(--payment-card-ground)",
      },
    },
    defaultVariants: {
      size: "default",
      tone: "navy",
      blank: false,
    },
  },
);

// An empty input is no content: a text part shows its placeholder until it is given words.
function isEmpty(node: React.ReactNode) {
  return node == null || node === false || node === "";
}

// A payment card drawn in CSS: the face, which scales with its own width, or the 40x26 mini. The
// picture is physical, so it never mirrors; a name given by aria-label or aria-labelledby makes it an image.
function PaymentCard({
  size = "default",
  tone = "navy",
  color,
  ink = "light",
  blank = false,
  className,
  style,
  children,
  ...props
}: PaymentCardProps) {
  const mini = size === "sm";
  const named = Boolean(props["aria-label"] || props["aria-labelledby"]);
  const key = color ? "custom" : TONES.includes(tone) ? tone : "navy";
  const inkKey = ink === "dark" ? "dark" : "light";

  return (
    <div
      data-slot="payment-card"
      data-size={mini ? "sm" : "default"}
      data-tone={key}
      data-ink={blank ? undefined : inkKey}
      data-blank={blank ? "" : undefined}
      role={named ? "img" : undefined}
      aria-hidden={mini && !named ? "true" : undefined}
      dir="ltr"
      style={
        {
          "--payment-card-ground": color || undefined,
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        paymentCardVariants({
          size: mini ? "sm" : "default",
          tone: key as PaymentCardTone | "custom",
          blank,
        }),
        className,
      )}
      {...props}
    >
      {blank ? null : (
        <span
          aria-hidden="true"
          data-slot="payment-card-glow"
          className={cn(
            "absolute aspect-square rounded-full bg-(--payment-card-glow) transition-colors duration-200 ease-out motion-reduce:transition-none",
            mini
              ? "-top-19/26 start-21/40 w-17/20"
              : "-top-8/9 start-50/107 w-53/54",
          )}
        />
      )}
      <div
        data-slot="payment-card-layout"
        className={cn(
          mini
            ? "absolute inset-0"
            : "relative grid size-full grid-cols-[6cqw_minmax(0,1fr)_auto_6cqw] grid-rows-[6cqw_9.24cqw_1fr_auto_auto_6cqw]",
        )}
      >
        <span
          aria-hidden="true"
          data-slot="payment-card-chip"
          className={cn(
            "rounded-(--payment-card-chip-radius)",
            mini
              ? "absolute start-1/8 top-4/13 h-3/13 w-1/5"
              : "col-start-2 row-start-2 grid aspect-4/3 h-full grid-cols-3",
            blank
              ? "bg-foreground/42 dark:bg-foreground/33"
              : "bg-payment-card-chip",
          )}
        >
          {mini || blank ? null : (
            <>
              <span className="h-1/3 self-center border-y border-black/17" />
              <span className="border-x border-black/17" />
              <span className="h-1/3 self-center border-y border-black/17" />
            </>
          )}
        </span>
        {mini && !blank ? (
          <span
            aria-hidden="true"
            data-slot="payment-card-stripe"
            className="absolute start-1/8 top-9/13 h-1/13 w-9/20 rounded-full bg-(--payment-card-quiet) group-data-[ink=dark]/payment-card:bg-black/40"
          />
        ) : null}
        {children}
      </div>
      {/* The mini's edge is drawn last, over the glow, as the face's ring sits outside it. In the dark room
          a card-coloured band lies under the tint, so the edge is the face ring's opaque grey on every tone. */}
      {mini && !blank ? (
        <span
          aria-hidden="true"
          data-slot="payment-card-edge"
          className="pointer-events-none absolute inset-0 rounded-(--payment-card-radius) dark:inset-ring dark:inset-ring-card"
        >
          <span className="absolute inset-0 rounded-(--payment-card-radius) inset-ring-foreground/10 group-data-[ink=dark]/payment-card:inset-ring dark:inset-ring dark:inset-ring-foreground/15" />
        </span>
      ) : null}
    </div>
  );
}

// The number: masked to its last four, or the children as given (a number being typed, in its groups).
function PaymentCardNumber({
  last4,
  className,
  children,
  ...props
}: PaymentCardNumberProps) {
  return (
    <span
      data-slot="payment-card-number"
      dir="ltr"
      className={cn(
        "col-span-2 col-start-2 row-start-4 truncate text-base leading-none font-medium tracking-wider text-white/95 tabular-nums group-data-blank/payment-card:text-muted-foreground group-data-[ink=dark]/payment-card:text-black/90 group-data-[size=sm]/payment-card:hidden @2xs:text-lg @xs:text-xl",
        className,
      )}
      {...props}
    >
      {isEmpty(children) ? (
        <>
          <span
            aria-hidden="true"
            className="text-(--payment-card-quiet) group-data-blank/payment-card:text-muted-foreground group-data-[ink=dark]/payment-card:text-black/40"
          >
            {"•••• "}
          </span>
          {last4 ? last4 : <span aria-hidden="true">••••</span>}
        </>
      ) : (
        children
      )}
    </span>
  );
}

// Who the card is in the name of; a name in any script reads in its own direction, at the card's left.
function PaymentCardHolder({
  className,
  children,
  ...props
}: PaymentCardHolderProps) {
  return (
    <span
      data-slot="payment-card-holder"
      dir="auto"
      className={cn(
        "col-start-2 row-start-5 min-w-0 max-w-full justify-self-start truncate text-xs leading-tight text-white/90 group-data-blank/payment-card:text-muted-foreground group-data-[ink=dark]/payment-card:text-black/75 group-data-[size=sm]/payment-card:hidden",
        className,
      )}
      {...props}
    >
      {isEmpty(children) ? PAYMENT_CARD_LABELS.holder : children}
    </span>
  );
}

function PaymentCardExpiry({
  className,
  children,
  ...props
}: PaymentCardExpiryProps) {
  return (
    <span
      data-slot="payment-card-expiry"
      dir="ltr"
      className={cn(
        "col-start-3 row-start-5 ms-3 justify-self-end text-xs leading-tight text-white/90 tabular-nums group-data-blank/payment-card:text-muted-foreground group-data-[ink=dark]/payment-card:text-black/75 group-data-[size=sm]/payment-card:hidden",
        className,
      )}
      {...props}
    >
      {isEmpty(children) ? PAYMENT_CARD_LABELS.expiry : children}
    </span>
  );
}

// The brand's place: the chip row's end on the face, the bottom end on the mini. Its child sizes itself.
function PaymentCardBrand({ className, ...props }: PaymentCardBrandProps) {
  return (
    <span
      data-slot="payment-card-brand"
      className={cn(
        "col-span-2 col-start-2 row-start-2 inline-flex h-full items-center justify-end justify-self-end group-data-[size=sm]/payment-card:absolute group-data-[size=sm]/payment-card:end-1/8 group-data-[size=sm]/payment-card:bottom-3/13 group-data-[size=sm]/payment-card:h-4/13",
        className,
      )}
      {...props}
    />
  );
}

export {
  PaymentCard,
  PaymentCardNumber,
  PaymentCardHolder,
  PaymentCardExpiry,
  PaymentCardBrand,
  PAYMENT_CARD_LABELS,
  paymentCardVariants,
};
export type {
  PaymentCardProps,
  PaymentCardSize,
  PaymentCardTone,
  PaymentCardInk,
  PaymentCardNumberProps,
  PaymentCardHolderProps,
  PaymentCardExpiryProps,
  PaymentCardBrandProps,
};
