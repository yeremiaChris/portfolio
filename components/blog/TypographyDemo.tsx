import type { ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PanelProps = {
  title: string;
  className?: string;
  children: ReactNode;
};

function Panel({ title, className, children }: PanelProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <p className="text-muted-foreground text-xs font-medium">{title}</p>
      <div
        className={cn(
          "bg-secondary ring-foreground/10 flex flex-1 flex-col gap-2 rounded-lg p-4 ring-1",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

function Line({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("bg-foreground/20 block h-1.5 rounded-full", className)}
    />
  );
}

const pairs = "grid grid-cols-1 gap-4 @xl:grid-cols-2";

const sentence =
  "Good typography is mostly invisible. People read the words and never think about the letters.";

const baseSizes = [
  { label: "12px", className: "text-xs" },
  { label: "16px", className: "text-base" },
  { label: "20px", className: "text-xl" },
] as const;

const majorSecond = [
  { step: "Step 0 · 16px", className: "text-[1rem]" },
  { step: "Step 1 · 18px", className: "text-[1.125rem]" },
  { step: "Step 2 · 20.25px", className: "text-[1.2656rem]" },
  { step: "Step 3 · 22.8px", className: "text-[1.4238rem]" },
] as const;

const perfectFourth = [
  { step: "Step 0 · 16px", className: "text-[1rem]" },
  { step: "Step 1 · 21.3px", className: "text-[1.3333rem]" },
  { step: "Step 2 · 28.4px", className: "text-[1.7777rem]" },
  { step: "Step 3 · 37.9px", className: "text-[2.3703rem]" },
] as const;

const leadings = [
  { label: "1.1: too tight", className: "leading-[1.1]" },
  { label: "1.5: comfortable", className: "leading-normal" },
  { label: "2.0: too loose", className: "leading-loose" },
] as const;

const measures = [
  { label: "About 25 characters: too narrow", width: "w-[25ch]" },
  { label: "About 66 characters: comfortable", width: "w-[66ch]" },
  { label: "About 110 characters: too wide", width: "w-[110ch]" },
] as const;

const fluidRows = [
  { label: "Fixed", sizes: ["text-[32px]", "text-[32px]", "text-[32px]"] },
  { label: "Stepped", sizes: ["text-[24px]", "text-[32px]", "text-[40px]"] },
  { label: "Fluid", sizes: ["text-[24px]", "text-[31.5px]", "text-[40px]"] },
] as const;

const fluidSizes = [
  ["32px", "32px", "32px"],
  ["24px", "32px", "40px"],
  ["24px", "31.5px", "40px"],
] as const;

const amounts = ["1,111.11", "8,888.88", "1,111.11", "8,888.88", "1,111.11"];

const spacingOverride = "leading-[1.5] tracking-[0.12em] [word-spacing:0.16em]";

const demos = {
  base: {
    caption:
      "The same sentence at 12, 16, and 20px. Small text suits captions, but a paragraph at 12px tires the eye. Around 16px is a common floor for long reading.",
    content: (
      <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-3">
        {baseSizes.map(({ label, className }) => (
          <Panel key={label} title={label}>
            <p className={cn("text-foreground", className)}>{sentence}</p>
          </Panel>
        ))}
      </div>
    ),
  },
  scale: {
    caption:
      "Two type scales from the same 16px base. A ratio of 1.125 (major second) climbs gently. A ratio of 1.333 (perfect fourth) climbs fast, so levels are easy to tell apart but large steps get big quickly.",
    content: (
      <div className={pairs}>
        <Panel title="Ratio 1.125, major second">
          {majorSecond.map(({ step, className }) => (
            <div key={step} className="flex flex-col">
              <span className="text-muted-foreground text-xs">{step}</span>
              <span className={cn("text-foreground font-semibold", className)}>
                Typography
              </span>
            </div>
          ))}
        </Panel>
        <Panel title="Ratio 1.333, perfect fourth">
          {perfectFourth.map(({ step, className }) => (
            <div key={step} className="flex flex-col">
              <span className="text-muted-foreground text-xs">{step}</span>
              <span className={cn("text-foreground font-semibold", className)}>
                Typography
              </span>
            </div>
          ))}
        </Panel>
      </div>
    ),
  },
  "line-height": {
    caption:
      "One paragraph at three line heights. Too tight and lines crowd each other. Too loose and the eye loses the next line. The middle one reads as a block.",
    content: (
      <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-3">
        {leadings.map(({ label, className }) => (
          <Panel key={label} title={label}>
            <p className={cn("text-foreground text-sm", className)}>
              {sentence}
            </p>
          </Panel>
        ))}
      </div>
    ),
  },
  measure: {
    caption:
      "Line sketches drawn to the same scale. Short lines break the sentence every few words. Long lines make the eye travel far to find the start of the next line. About 45 to 75 characters is the usual target.",
    content: (
      <Panel title="Line length" className="gap-4 overflow-hidden">
        {measures.map(({ label, width }) => (
          <div key={label} className="flex min-w-0 flex-col gap-1.5">
            <span className="text-foreground text-xs">{label}</span>
            <div className="flex flex-col gap-1.5 text-[0.4rem]">
              {[0, 1, 2].map((row) => (
                <Line key={row} className={cn("max-w-full", width)} />
              ))}
            </div>
          </div>
        ))}
      </Panel>
    ),
  },
  pairing: {
    caption:
      "Left: two families with clear jobs, one for the heading and one for body text. Right: three families with no jobs. Each line speaks in a different voice, so nothing reads as the title.",
    content: (
      <div className={pairs}>
        <Panel title="Two families, clear jobs">
          <p className="font-heading text-foreground text-2xl font-semibold">
            Quarterly report
          </p>
          <p className="text-foreground font-sans text-sm">
            Revenue grew in every region.
          </p>
          <p className="text-muted-foreground font-sans text-xs">
            Updated Monday, 09:00
          </p>
        </Panel>
        <Panel title="Three families, no jobs">
          <p className="text-foreground font-serif text-2xl italic">
            Quarterly report
          </p>
          <p className="text-foreground font-mono text-sm">
            Revenue grew in every region.
          </p>
          <p className="text-muted-foreground font-heading text-xs">
            Updated Monday, 09:00
          </p>
        </Panel>
      </div>
    ),
  },
  weights: {
    caption:
      "Left: four weights, each with a job. Right: an ultralight weight at 12px on a dark surface. The strokes are so thin that the words almost disappear, even though the color passes the contrast ratio.",
    content: (
      <div className={pairs}>
        <Panel title="Weights with jobs">
          <p className="text-foreground text-sm font-normal">
            Regular 400: body text
          </p>
          <p className="text-foreground text-sm font-medium">
            Medium 500: labels and buttons
          </p>
          <p className="text-foreground text-sm font-semibold">
            Semibold 600: headings
          </p>
          <p className="text-foreground text-sm font-bold">
            Bold 700: use sparingly
          </p>
        </Panel>
        <Panel title="Too thin at a small size">
          <p className="text-foreground text-xs font-extralight">
            Ultralight 200 at 12px: the strokes are thinner than a pixel on many
            screens, so the words nearly vanish on a dark background.
          </p>
          <p className="text-foreground text-xs font-normal">
            Regular 400 at 12px: the same words, easy to read.
          </p>
        </Panel>
      </div>
    ),
  },
  tracking: {
    caption:
      "Letter spacing, or tracking. Capitals look too tight at the default and need a little extra space. Large lowercase headings often look better a touch tighter than the default.",
    content: (
      <div className={pairs}>
        <Panel title="Default spacing">
          <p className="text-foreground text-xs font-medium tracking-normal uppercase">
            New in this release
          </p>
          <p className="text-foreground text-4xl font-semibold tracking-normal">
            Spacing
          </p>
        </Panel>
        <Panel title="Adjusted">
          <p className="text-foreground text-xs font-medium tracking-[0.08em] uppercase">
            New in this release
          </p>
          <p className="text-foreground text-4xl font-semibold tracking-[-0.02em]">
            Spacing
          </p>
        </Panel>
      </div>
    ),
  },
  headings: {
    caption:
      "Left: a heading with loose line height that wraps and leaves one word alone on the last line. Right: tight line height and balanced wrapping, so the lines are even and the heading reads as one unit.",
    content: (
      <div className={pairs}>
        <Panel title="Loose, one word left over">
          <p className="text-foreground max-w-[16rem] text-2xl leading-loose font-semibold">
            Clear type makes every screen easier to read
          </p>
        </Panel>
        <Panel title="Tight and balanced">
          <p className="text-foreground max-w-[16rem] text-2xl leading-tight font-semibold text-balance">
            Clear type makes every screen easier to read
          </p>
        </Panel>
      </div>
    ),
  },
  fluid: {
    caption:
      "A heading size at three screen widths. Fixed never changes. Stepped jumps at breakpoints. Fluid grows smoothly between a smallest and a largest size, so every width gets its own size.",
    content: (
      <div className="grid grid-cols-[4.5rem_repeat(3,minmax(0,1fr))] items-end gap-x-2 gap-y-4">
        <span aria-hidden="true" />
        {["320px wide", "768px wide", "1280px wide"].map((width) => (
          <span key={width} className="text-muted-foreground text-xs">
            {width}
          </span>
        ))}
        {fluidRows.map(({ label, sizes }, rowIndex) => (
          <div key={label} className="contents">
            <span className="text-foreground text-xs font-medium">{label}</span>
            {sizes.map((size, index) => (
              <span key={index} className="flex flex-col">
                <span
                  className={cn(
                    "text-foreground leading-none font-semibold",
                    size,
                  )}
                >
                  Aa
                </span>
                <span className="text-muted-foreground mt-1 text-xs">
                  {fluidSizes[rowIndex][index]}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    ),
  },
  numbers: {
    caption:
      "A column of amounts with proportional figures on the left and tabular figures on the right. The amounts use only 1s and 8s, the narrowest and widest digits, to make the difference easy to see. With tabular figures every digit has the same width, so every row lines up.",
    content: (
      <div className={pairs}>
        {[
          { title: "Proportional figures", className: "proportional-nums" },
          { title: "Tabular figures", className: "tabular-nums" },
        ].map(({ title, className }) => (
          <Panel key={title} title={title}>
            <table className="w-full text-base">
              <caption className="sr-only">Amounts, {title}</caption>
              <thead>
                <tr className="text-muted-foreground text-xs">
                  <th scope="col" className="text-left font-medium">
                    Item
                  </th>
                  <th scope="col" className="text-right font-medium">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className={className}>
                {amounts.map((amount, index) => (
                  <tr key={index}>
                    <th
                      scope="row"
                      className="text-foreground py-0.5 text-left font-normal"
                    >
                      Item {index + 1}
                    </th>
                    <td className="text-foreground py-0.5 text-right">
                      {amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        ))}
      </div>
    ),
  },
  ui: {
    caption:
      "Text in a small form. Left: a visible label, a short hint under the field, and a button that says what it does. Right: a placeholder instead of a label, a tiny hint, and an all-caps button label in tiny type.",
    content: (
      <div className={pairs}>
        <Panel title="Clear">
          <label
            className="text-foreground text-sm font-medium"
            htmlFor="ui-ok"
          >
            Email address
          </label>
          <input
            id="ui-ok"
            readOnly
            value="ada@example.com"
            className="bg-background ring-foreground/15 text-foreground h-10 rounded-md px-3 text-sm ring-1"
          />
          <p className="text-muted-foreground text-xs">
            We only use it to send receipts.
          </p>
          <span className="bg-primary text-primary-foreground mt-1 inline-flex min-h-10 items-center justify-center self-start rounded-md px-4 text-sm font-medium">
            Save changes
          </span>
        </Panel>
        <Panel title="Hard to use">
          <input
            aria-label="Email address"
            readOnly
            placeholder="email"
            className="bg-background ring-foreground/15 placeholder:text-muted-foreground h-10 rounded-md px-3 text-sm ring-1"
          />
          <p className="text-muted-foreground text-[10px]">
            We only use it to send receipts.
          </p>
          <span className="bg-primary text-primary-foreground mt-1 inline-flex min-h-10 items-center justify-center self-start rounded-md px-4 text-[10px] uppercase">
            Submit
          </span>
        </Panel>
      </div>
    ),
  },
  dark: {
    caption:
      "Two dark surfaces. Left: pure white, light-weight text on pure black, which glows and looks thin. Right: slightly dimmer text in a regular weight on a dark gray surface, which is calmer to read.",
    content: (
      <div className={pairs}>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-muted-foreground text-xs font-medium">
            Pure white, light weight
          </p>
          <div className="flex-1 rounded-lg bg-black p-4 ring-1 ring-white/20">
            <p className="text-sm font-light text-white">{sentence}</p>
          </div>
        </div>
        <Panel title="Off-white, regular weight">
          <p className="text-foreground text-sm font-normal">{sentence}</p>
        </Panel>
      </div>
    ),
  },
  spacing: {
    caption:
      "The WCAG text spacing test applied to the same message: line height 1.5, letter spacing 0.12em, and word spacing 0.16em. Left: a fixed-height box clips the text. Right: a box that grows with its content keeps everything visible.",
    content: (
      <div className={pairs}>
        <Panel title="Fixed height: text is cut off">
          <div className="bg-background ring-foreground/15 h-16 overflow-hidden rounded-md p-3 ring-1">
            <p className={cn("text-foreground text-sm", spacingOverride)}>
              Your changes are saved. You can close this window or continue to
              the next step whenever you are ready.
            </p>
          </div>
        </Panel>
        <Panel title="Grows with content: nothing is lost">
          <div className="bg-background ring-foreground/15 rounded-md p-3 ring-1">
            <p className={cn("text-foreground text-sm", spacingOverride)}>
              Your changes are saved. You can close this window or continue to
              the next step whenever you are ready.
            </p>
          </div>
        </Panel>
      </div>
    ),
  },
} satisfies Record<string, { caption: string; content: ReactNode }>;

type TypographyDemoProps = {
  variant: keyof typeof demos;
};

export function TypographyDemo({ variant }: TypographyDemoProps) {
  const { caption, content } = demos[variant];

  return (
    <figure className="not-prose my-6">
      <Card className="bg-card">
        <CardContent className="@container">{content}</CardContent>
      </Card>
      <figcaption className="text-muted-foreground mt-2 text-xs">
        {caption}
      </figcaption>
    </figure>
  );
}
