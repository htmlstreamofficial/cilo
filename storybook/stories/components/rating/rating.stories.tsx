import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { DirectionProvider } from "@/components/ui/direction";
import {
  FieldDescription,
  FieldError,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import {
  Rating,
  RatingClear,
  RatingGroup,
  RatingItem,
  RatingValue,
} from "@/components/ui/cilo/rating/rating";
import type { RatingLabels } from "@/components/ui/cilo/rating/rating";

const STAY_WORDS = ["Terrible", "Poor", "Okay", "Good", "Great"];

const ANSWER_LABELS: Partial<RatingLabels> = {
  words: ["Not really", "Partly", "Yes, fully"],
  value: (value, _max, word) => word ?? String(value),
};

const HEART_LABELS: Partial<RatingLabels> = {
  value: (value) => `${value} ${value === 1 ? "heart" : "hearts"}`,
};

const ARABIC_LABELS: Partial<RatingLabels> = {
  value: (value) =>
    value === 1 ? "نجمة واحدة" : value === 2 ? "نجمتان" : `${value} نجوم`,
  score: (value, max) => `التقييم ${value} من ${max}`,
  none: "بلا تقييم",
  clear: "مسح التقييم",
};

const REVIEWS = [
  { name: "Lena Brandt", rating: 5, text: "Quiet room, fast check-in." },
  { name: "Tom Okoro", rating: 2, text: "The lift was out for two days." },
  { name: "Aiko Mori", rating: 4, text: "Great breakfast, thin walls." },
];

const SIZES = ["xs", "sm", "default", "lg"] as const;

// A radio question is a FieldSet named by its legend, as shadcn's radio groups are; Clear takes
// the legend as its description from the group, so it says which question it empties.
function StayField() {
  return (
    <FieldSet>
      <FieldLegend variant="label" id="stay-legend">
        Rate your stay
      </FieldLegend>
      <Rating name="stay" labels={{ words: STAY_WORDS }}>
        <RatingGroup aria-labelledby="stay-legend">
          <RatingItem />
        </RatingGroup>
        <RatingValue />
        <RatingClear />
      </Rating>
    </FieldSet>
  );
}

function ControlledRating() {
  const [value, setValue] = React.useState<number | null>(3);
  const [reason, setReason] = React.useState("none yet");

  return (
    <div className="flex flex-col gap-3">
      <Rating
        value={value}
        onValueChange={(next, details) => {
          setValue(next);
          setReason(`${next ?? "null"} (${details.reason})`);
        }}
        labels={{ words: STAY_WORDS }}
      >
        <RatingGroup aria-label="Rate your stay">
          <RatingItem />
        </RatingGroup>
        <RatingValue />
        <RatingClear />
      </Rating>
      <p className="text-sm text-muted-foreground">Last change: {reason}</p>
    </div>
  );
}

function ProductScore() {
  return (
    <div className="flex flex-col gap-2">
      <p id="duvet-title" className="font-medium">
        Linen duvet cover
      </p>
      <div className="flex items-center gap-2">
        <Rating readOnly value={4.3} size="sm">
          <RatingGroup aria-labelledby="duvet-title">
            <RatingItem />
          </RatingGroup>
          <RatingValue />
        </Rating>
        <a href="#reviews" className="text-sm underline underline-offset-4">
          128 reviews
        </a>
      </div>
    </div>
  );
}

function NotRated() {
  return (
    <div className="flex items-center gap-2">
      <Rating readOnly value={null} size="sm" />
      <span className="text-sm text-muted-foreground">No reviews yet</span>
    </div>
  );
}

// Scores at each size, then answers: an answer's star pads to a 24 px target at every size.
function Sizes() {
  return (
    <div className="flex flex-col gap-3">
      {SIZES.map((size) => (
        <Rating key={`score-${size}`} readOnly value={3} size={size} />
      ))}
      {SIZES.map((size) => (
        <Rating key={`answer-${size}`} defaultValue={3} size={size}>
          <RatingGroup aria-label={`Answer at size ${size}`}>
            <RatingItem />
          </RatingGroup>
        </Rating>
      ))}
    </div>
  );
}

function DisabledRating() {
  return (
    <Rating defaultValue={3} disabled>
      <RatingGroup aria-label="Rate your stay">
        <RatingItem />
      </RatingGroup>
      <RatingClear />
    </Rating>
  );
}

// The description is linked from the start; the error joins it only once it shows.
function RequiredField() {
  const [value, setValue] = React.useState<number | null>(null);
  const [sent, setSent] = React.useState(false);
  const invalid = sent && value === null;

  return (
    <form
      noValidate
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <FieldSet data-invalid={invalid || undefined}>
        <FieldLegend variant="label" id="trip-legend">
          Rate your trip
        </FieldLegend>
        <Rating
          name="trip"
          required
          invalid={invalid}
          value={value}
          onValueChange={setValue}
        >
          <RatingGroup
            aria-labelledby="trip-legend"
            aria-describedby={
              invalid ? "trip-description trip-error" : "trip-description"
            }
          >
            <RatingItem />
          </RatingGroup>
        </Rating>
        <FieldDescription id="trip-description">
          One to five stars.
        </FieldDescription>
        {invalid && <FieldError id="trip-error">Choose a rating.</FieldError>}
      </FieldSet>
      <Button type="submit" className="self-start">
        Send review
      </Button>
    </form>
  );
}

// An inline heart, solid for the filled copy and an outline for the empty one: icon libraries
// draw a filled heart differently, and phosphor's regular icon fills with nothing.
function HeartGlyph({ outline }: { outline: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={outline ? "none" : "currentColor"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.9 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.7 1.1-1.6 2.7-2.7 4.7-2.7 3.4 0 5.7 3.3 4.5 6.7-1.7 4.7-9.2 9.3-9.2 9.3z"
      />
    </svg>
  );
}

function Hearts() {
  return (
    <Rating defaultValue={3} labels={HEART_LABELS}>
      <RatingGroup aria-label="How much did you love it?">
        <RatingItem className="text-destructive">
          {({ copy }) => <HeartGlyph outline={copy === "empty"} />}
        </RatingItem>
      </RatingGroup>
    </Rating>
  );
}

function Faces() {
  return (
    <FieldSet>
      <FieldLegend variant="label" id="answer-legend">
        Did this answer your question?
      </FieldLegend>
      <Rating max={3} fill="single" size="lg" labels={ANSWER_LABELS}>
        <RatingGroup aria-labelledby="answer-legend">
          <RatingItem>
            {({ index }) =>
              index === 1 ? (
                <IconPlaceholder
                  lucide="FrownIcon"
                  tabler="IconMoodSad"
                  hugeicons="Sad01Icon"
                  phosphor="SmileySadIcon"
                  remixicon="RiEmotionSadLine"
                />
              ) : index === 2 ? (
                <IconPlaceholder
                  lucide="MehIcon"
                  tabler="IconMoodNeutral"
                  hugeicons="NeutralIcon"
                  phosphor="SmileyMehIcon"
                  remixicon="RiEmotionNormalLine"
                />
              ) : (
                <IconPlaceholder
                  lucide="SmileIcon"
                  tabler="IconMoodSmile"
                  hugeicons="SmileIcon"
                  phosphor="SmileyIcon"
                  remixicon="RiEmotionLine"
                />
              )
            }
          </RatingItem>
        </RatingGroup>
        <RatingValue />
      </Rating>
    </FieldSet>
  );
}

function ReviewList() {
  return (
    <ul className="flex flex-col divide-y">
      {REVIEWS.map((review) => (
        <li key={review.name} className="flex flex-col gap-1 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium">{review.name}</span>
            <Rating readOnly value={review.rating} size="sm" />
          </div>
          <p className="text-sm text-muted-foreground">{review.text}</p>
        </li>
      ))}
    </ul>
  );
}

function TenPoints() {
  return (
    <Rating max={10} defaultValue={7}>
      <RatingGroup aria-label="How hard was the climb?">
        <RatingItem />
      </RatingGroup>
      <RatingValue />
    </Rating>
  );
}

function RightToLeft() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-col gap-3">
        <Rating defaultValue={2} labels={ARABIC_LABELS}>
          <RatingGroup aria-label="قيّم إقامتك">
            <RatingItem />
          </RatingGroup>
          <RatingClear />
        </Rating>
        <Rating readOnly value={3.5} labels={ARABIC_LABELS} />
      </div>
    </DirectionProvider>
  );
}

const meta: Meta = {
  title: "Components/Rating/Core",
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <StayField /> };

export const Controlled: Story = { render: () => <ControlledRating /> };

export const ReadOnly: Story = {
  name: "Read Only",
  render: () => <ProductScore />,
};

export const NotRatedYet: Story = {
  name: "Not Rated",
  render: () => <NotRated />,
};

export const SizesStory: Story = { name: "Sizes", render: () => <Sizes /> };

export const Disabled: Story = { render: () => <DisabledRating /> };

export const Required: Story = { render: () => <RequiredField /> };

export const HeartsStory: Story = { name: "Hearts", render: () => <Hearts /> };

export const FacesStory: Story = { name: "Faces", render: () => <Faces /> };

export const Reviews: Story = { render: () => <ReviewList /> };

export const TenPointsStory: Story = {
  name: "Ten Points",
  render: () => <TenPoints />,
};

export const RTL: Story = { render: () => <RightToLeft /> };
