import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const CHART_BLOCKS = [
  block("b-chart-1", {
    title: "Chart Demo",
    description:
      "An interactive bar chart in a card: the header's totals switch between the desktop and mobile series, with a date tooltip.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
    shadcnExample: "ChartDemo",
    shadcnAdapted: "labelFormatter value through String() for stock types",
  }),
  block("b-chart-2", {
    title: "Bar Chart",
    description:
      "The first step of building a chart: a ChartContainer with a config and two bar series.",
    categories: ["chart-examples"],
    deps: ["chart"],
    npm: ["recharts"],
    shadcnExample: "ChartExample",
    shadcnAdapted: "hex colors replaced by --chart-1/--chart-2",
  }),
  block("b-chart-3", {
    title: "Bar Chart with Grid",
    description:
      "The bar chart with a CartesianGrid of horizontal lines added.",
    categories: ["chart-examples"],
    deps: ["chart"],
    npm: ["recharts"],
    shadcnExample: "ChartBarDemoGrid",
    shadcnAdapted: "hex colors replaced by --chart-1/--chart-2",
  }),
  block("b-chart-4", {
    title: "Bar Chart with Axis",
    description:
      "The bar chart with an XAxis of abbreviated month names added.",
    categories: ["chart-examples"],
    deps: ["chart"],
    npm: ["recharts"],
    shadcnExample: "ChartBarDemoAxis",
    shadcnAdapted: "hex colors replaced by --chart-1/--chart-2",
  }),
  block("b-chart-5", {
    title: "Bar Chart with Tooltip",
    description:
      "The bar chart with ChartTooltip and ChartTooltipContent added.",
    categories: ["chart-examples"],
    deps: ["chart"],
    npm: ["recharts"],
    shadcnExample: "ChartBarDemoTooltip",
    shadcnAdapted: "hex colors replaced by --chart-1/--chart-2",
  }),
  block("b-chart-6", {
    title: "Bar Chart with Legend",
    description: "The bar chart with ChartLegend and ChartLegendContent added.",
    categories: ["chart-examples"],
    deps: ["chart"],
    npm: ["recharts"],
    shadcnExample: "ChartBarDemoLegend",
    shadcnAdapted: "hex colors replaced by --chart-1/--chart-2",
  }),
  block("b-chart-7", {
    title: "Tooltip Indicators",
    description:
      "Three bar charts with the tooltip open at rest: dot, line and dashed indicators, the last with hideLabel.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-8", {
    title: "Trend Line Chart",
    description:
      "A titled chart region that names the metric, unit, interval and freshness, with tooltip, legend, a caption stating the relationship and the keyboard path to each reading.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-9", {
    title: "Stacked Area Chart",
    description:
      "Composition over time: exclusive series stacked so the top edge is the total, with the caption saying which series that total includes.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-10", {
    title: "Category Bar Chart",
    description:
      "Discrete categories compared from a zero baseline in their contract order (a funnel, never re-sorted), each bar labeled with its value.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-11", {
    title: "Scatter Relationship Chart",
    description:
      "Two numeric variables, one mark per record: both axes carry a name and unit and the tooltip names the record behind each dot.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-12", {
    title: "Histogram Chart",
    description:
      "A distribution across contiguous bins with touching bars; the description discloses the bin width and the open last bin.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-13", {
    title: "Donut Share Chart",
    description:
      "Part-to-whole with four exclusive categories and a known total placed in the hole, so slices read as shares of a stated number.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-14", {
    title: "Ranked Bar Chart",
    description:
      "Horizontal bars sorted by value because ranking is the relationship shown; long category names stay readable as text.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-15", {
    title: "Legend Toggle Chart",
    description:
      "Legend items are toggles that change visibility only: the last visible series cannot be hidden, a status announces what is shown, and the total says which series it sums.",
    categories: ["chart-examples"],
    deps: ["chart", "card", "button", "utils"],
    npm: ["recharts"],
  }),
  block("b-chart-16", {
    title: "Missing Value Chart",
    description:
      "A missing observation is a gap that reads Unavailable and stays out of the average, while a genuine zero is drawn at zero and counted; coverage is disclosed.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-17", {
    title: "Loading Refresh Chart",
    description:
      "Cluster CPU and memory use as an area chart in a card with Refresh: a refresh keeps the previous plot on screen until the new one arrives, and a failure turns the button into Retry.",
    categories: ["chart-examples"],
    deps: ["chart", "card", "button", "spinner", "utils"],
    npm: ["recharts"],
  }),
  block("b-chart-18", {
    title: "Range Selector Chart",
    description:
      "A range selector line chart of tickets opened and resolved under a Last 7 / 30 / 90 days toggle that owns the query, dropping late responses and reverting on failure.",
    categories: ["chart-examples"],
    deps: ["chart", "card", "toggle-group"],
    npm: ["recharts"],
  }),
  block("b-chart-19", {
    title: "Target Reference Chart",
    description:
      "A line chart with a focused y domain whose description states it, plus the SLO target and an incident window drawn as named references.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-20", {
    title: "Compact Trend Chart",
    description:
      "A narrow card with a bar chart of orders per month over a year, each month's initial on the axis so all twelve ticks fit, and the full month in the tooltip.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-21", {
    title: "Patterned Series Chart",
    description:
      "Series distinguished by stroke pattern and marker shape as well as color, mirrored by legend glyphs, with the draw-in animation skipped under prefers-reduced-motion.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-22", {
    title: "Waterfall Chart",
    description:
      "A horizontal waterfall chart: signed steps floating from the running total between two totals that stand on zero, increases and decreases colored apart.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-23", {
    title: "Plan vs Actual Chart",
    description:
      "A dashed plan over the whole span, actual stopping at the current week, and the gap between them as a range area, each named in the description.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-24", {
    title: "Capacity Bars Chart",
    description:
      "Horizontal bars normalized to each row's own capacity, split at 100 percent so the overrun is its own destructive series, with the capacity line and the raw hours in the tooltip.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-25", {
    title: "Selectable Bars Chart",
    description:
      "A compact bar chart where a click anywhere in a day's column picks it, marked by a dot above its bar, with the pick read out and Previous/Next buttons as the keyboard path.",
    categories: ["chart-examples"],
    deps: ["chart", "card", "button"],
    npm: ["recharts"],
  }),
  block("b-chart-26", {
    title: "Average Line Bar Chart",
    description:
      "Daily bars with a dashed average line and a shaded discount band whose keys sit in a legend under the chart, and figures printed only on the peak and the latest bar.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-27", {
    title: "Histogram Markers Chart",
    description:
      "A basket-value histogram with quiet dashed median and p90 lines labeled with the bin they fall in, and one accented free-delivery threshold, the bins past it shaded and colored as a group.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-28", {
    title: "Regrouping Grain Chart",
    description:
      "A Day / Week / Weekday toggle regroups the same daily orders; weeks and weekdays compare per day, since a total would favour the group holding more days, and the tooltip names the per-day series.",
    categories: ["chart-examples"],
    deps: ["chart", "card", "toggle-group"],
    npm: ["recharts"],
  }),
  block("b-chart-29", {
    title: "Dumbbell Chart",
    description:
      "Then against now per row: a rule between a muted then-dot and an accented now-dot drawn from one range bar, whichever way the value moved, with a legend.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-30", {
    title: "Linked Highlight Chart",
    description:
      "A bar chart and its table as one set of rows: pointing at a column lights its row, and pointing at or focusing a row lights its column while the rest fade.",
    categories: ["chart-examples"],
    deps: ["chart", "card", "table"],
    npm: ["recharts"],
  }),
  block("b-chart-31", {
    title: "Sparkline Stat",
    description:
      "A small revenue stat card: the total of daily revenue, a badge with the signed change against the prior period, an axis-less sparkline, and a footer sentence stating the change in words.",
    categories: ["chart-examples"],
    deps: ["chart", "card", "badge"],
    npm: ["recharts"],
  }),
  block("b-chart-32", {
    title: "Long Tail Pie Chart",
    description:
      "A pie of the four largest categories with the rest folded into one Other slice, beside a list of every amount and share whose Other row discloses the folded categories.",
    categories: ["chart-examples"],
    deps: ["chart", "card", "button"],
    npm: ["recharts"],
  }),
  block("b-chart-33", {
    title: "Mirrored Bars Chart",
    description:
      "Two counts of the same unit drawn from one zero line, paid sign-ups up and free sign-ups down, each keeping its own baseline, with ticks and tooltip reading absolute counts.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-34", {
    title: "Peer Rank Chart",
    description:
      "Where one project stands among its peers on four metrics: a row per metric on its own min–max scale, peers as small dots, this project as the larger accent dot, with its rank.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-35", {
    title: "Box Plot Chart",
    description:
      "A box plot of delivery time per carrier: quartile boxes with medians and Tukey whiskers, outliers as their own points, and every group's figures in the caption.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
  block("b-chart-36", {
    title: "Brush Range Chart",
    description:
      "A chart whose brush and two day selects edit one draft range the plot previews; Apply commits it, Cancel drops only the draft, Clear returns to the whole period, and the ends can't cross.",
    categories: ["chart-examples"],
    deps: ["chart", "card", "button", "select"],
    npm: ["recharts"],
  }),
  block("b-chart-37", {
    title: "Linked Crosshair Chart",
    description:
      "Two stacked charts share one minute axis and one crosshair through syncId; where the second series has no sample its tooltip reads Unavailable instead of borrowing a value.",
    categories: ["chart-examples"],
    deps: ["chart", "card"],
    npm: ["recharts"],
  }),
];
