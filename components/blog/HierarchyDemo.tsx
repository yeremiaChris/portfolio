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
          "bg-secondary ring-foreground/10 flex flex-1 flex-col rounded-lg p-4 ring-1",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

function Bar({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("block h-2 rounded-full", className)}
    />
  );
}

function Field({ label }: { label: string }) {
  return (
    <>
      <span className="text-foreground text-sm">{label}</span>
      <span
        aria-hidden="true"
        className="bg-background ring-foreground/15 block h-8 rounded-md ring-1"
      />
    </>
  );
}

const pairs = "grid grid-cols-1 gap-4 @xl:grid-cols-2";

const scaleSteps = [
  { px: 4, className: "w-1" },
  { px: 8, className: "w-2" },
  { px: 12, className: "w-3" },
  { px: 16, className: "w-4" },
  { px: 24, className: "w-6" },
  { px: 32, className: "w-8" },
  { px: 48, className: "w-12" },
  { px: 64, className: "w-16" },
] as const;

const densities = [
  { label: "Compact, 32px rows", row: "h-8" },
  { label: "Default, 40px rows", row: "h-10" },
  { label: "Comfortable, 48px rows", row: "h-12" },
] as const;

const densityItems = ["Inbox", "Drafts", "Sent", "Archive"];

const demos = {
  hierarchy: {
    caption:
      "The same pricing card twice. On the left every line has the same size, weight, and color, so nothing leads. On the right the plan name and price lead, details recede, and the button is the only filled shape.",
    content: (
      <div className={pairs}>
        <Panel title="Everything equal" className="gap-1.5">
          <p className="text-foreground text-sm">Pro plan</p>
          <p className="text-foreground text-sm">$12 per month</p>
          <p className="text-foreground text-sm">Billed yearly</p>
          <p className="text-foreground text-sm">14-day free trial</p>
          <p className="text-foreground text-sm">Start trial</p>
        </Panel>
        <Panel title="Ranked" className="gap-1">
          <p className="text-foreground text-sm font-semibold">Pro plan</p>
          <p className="text-foreground text-3xl font-semibold">
            $12
            <span className="text-muted-foreground text-sm font-normal">
              {" "}
              per month
            </span>
          </p>
          <p className="text-muted-foreground text-xs">
            Billed yearly. 14-day free trial.
          </p>
          <span className="bg-primary text-primary-foreground mt-3 inline-flex min-h-10 items-center justify-center rounded-md px-4 text-sm font-medium">
            Start trial
          </span>
        </Panel>
      </div>
    ),
  },
  size: {
    caption:
      "Three sizes cover title, subtitle, and body. Adding more sizes blurs the ranking because neighbours look almost the same.",
    content: (
      <div className={pairs}>
        <Panel title="Three sizes" className="gap-1">
          <p className="text-foreground text-2xl font-semibold">
            Weekly report
          </p>
          <p className="text-foreground text-base">Revenue and signups</p>
          <p className="text-muted-foreground text-sm">
            Updated every Monday at 09:00.
          </p>
        </Panel>
        <Panel title="Six sizes" className="gap-1">
          <p className="text-foreground text-xl font-semibold">Weekly report</p>
          <p className="text-foreground text-lg">Revenue and signups</p>
          <p className="text-foreground text-base">Updated every Monday</p>
          <p className="text-muted-foreground text-sm">
            at 09:00 for the team.
          </p>
          <p className="text-muted-foreground text-xs">Sent by the bot.</p>
        </Panel>
      </div>
    ),
  },
  contrast: {
    caption:
      "Four roles, four treatments. Weight and color separate them. Each stays readable, because de-emphasized text still has to meet the text contrast minimum.",
    content: (
      <Panel title="Text roles" className="gap-3">
        <p className="text-foreground text-lg font-semibold">
          Primary: the thing to read first
        </p>
        <p className="text-foreground text-sm">
          Body: normal weight, full contrast, for the main reading.
        </p>
        <p className="text-muted-foreground text-sm">
          Secondary: softer color for dates, hints, and metadata.
        </p>
        <p className="text-primary text-sm font-medium">
          Accent: reserved for the one action or link that matters.
        </p>
      </Panel>
    ),
  },
  reading: {
    caption:
      "A sketch of where attention goes. Bright marks are what people tend to read. In a wall of text they cluster at the top and the start of lines. With headings and short lines, they land on the headings.",
    content: (
      <div className={pairs}>
        <Panel title="Unformatted text" className="gap-2.5">
          <div className="flex gap-1">
            <Bar className="bg-primary w-full" />
          </div>
          <div className="flex gap-1">
            <Bar className="bg-primary w-3/4" />
            <Bar className="bg-foreground/15 w-1/4" />
          </div>
          <div className="flex gap-1">
            <Bar className="bg-primary w-2/5" />
            <Bar className="bg-foreground/15 w-3/5" />
          </div>
          <div className="flex gap-1">
            <Bar className="bg-primary w-2/5" />
            <Bar className="bg-foreground/15 w-3/5" />
          </div>
          <div className="flex gap-1">
            <Bar className="bg-primary w-1/5" />
            <Bar className="bg-foreground/15 w-4/5" />
          </div>
          <Bar className="bg-foreground/15 w-full" />
        </Panel>
        <Panel title="Headings and short blocks" className="gap-2.5">
          <Bar className="bg-primary h-3 w-2/3" />
          <Bar className="bg-foreground/15 w-full" />
          <Bar className="bg-foreground/15 w-5/6" />
          <Bar className="bg-primary mt-2 h-3 w-1/2" />
          <Bar className="bg-foreground/15 w-full" />
          <Bar className="bg-foreground/15 w-3/4" />
        </Panel>
      </div>
    ),
  },
  grouping: {
    caption:
      "Same form twice. On the left, spacing is even, so a label is as close to the field above as to its own field. On the right, each label hugs its field and the groups are set apart.",
    content: (
      <div className={pairs}>
        <Panel title="Even spacing" className="gap-3">
          <Field label="First name" />
          <Field label="Last name" />
          <Field label="Email" />
        </Panel>
        <Panel title="Grouped by proximity" className="gap-5">
          <div className="flex flex-col gap-1">
            <Field label="First name" />
          </div>
          <div className="flex flex-col gap-1">
            <Field label="Last name" />
          </div>
          <div className="flex flex-col gap-1">
            <Field label="Email" />
          </div>
        </Panel>
      </div>
    ),
  },
  rhythm: {
    caption:
      "Aligned leading icons and one steady gap make a list easy to scan. Uneven offsets and gaps make the eye work to find each row's start.",
    content: (
      <div className={pairs}>
        <Panel title="Aligned, steady gaps" className="gap-3">
          {["Design review", "Sprint planning", "Retro"].map((name) => (
            <div key={name} className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="bg-primary/30 size-8 shrink-0 rounded-full"
              />
              <span className="text-foreground text-sm">{name}</span>
            </div>
          ))}
        </Panel>
        <Panel title="Uneven offsets and gaps">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="bg-primary/30 size-8 shrink-0 rounded-full"
            />
            <span className="text-foreground text-sm">Design review</span>
          </div>
          <div className="mt-5 ml-4 flex items-center gap-2">
            <span
              aria-hidden="true"
              className="bg-primary/30 size-6 shrink-0 rounded-full"
            />
            <span className="text-foreground text-sm">Sprint planning</span>
          </div>
          <div className="mt-2 ml-1 flex items-center gap-4">
            <span
              aria-hidden="true"
              className="bg-primary/30 size-8 shrink-0 rounded-full"
            />
            <span className="text-foreground text-sm">Retro</span>
          </div>
        </Panel>
      </div>
    ),
  },
  scale: {
    caption:
      "A spacing scale is a short list of allowed values. Carbon, for example, lists 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, and up. Every gap and padding picks from the list.",
    content: (
      <Panel title="Sample scale (px)" className="gap-2.5">
        {scaleSteps.map(({ px, className }) => (
          <div key={px} className="flex items-center gap-3">
            <span className="text-muted-foreground w-10 shrink-0 font-mono text-xs">
              {px}px
            </span>
            <span
              aria-hidden="true"
              className={cn("bg-primary/60 block h-3 rounded-sm", className)}
            />
          </div>
        ))}
      </Panel>
    ),
  },
  "inner-outer": {
    caption:
      "Inner space is padding, the room between a box's edge and its content. Outer space is the gap between boxes. Keep inner space smaller than the gap between cards, so each card reads as one unit.",
    content: (
      <div className="grid grid-cols-1 gap-6 @xl:grid-cols-2">
        {["Project Alpha", "Project Beta"].map((name) => (
          <div
            key={name}
            className="bg-primary/10 ring-primary/40 rounded-lg p-4 ring-1"
          >
            <div className="bg-secondary rounded-md px-3 py-4">
              <p className="text-foreground text-sm font-medium">{name}</p>
              <p className="text-muted-foreground text-xs">
                Padding: the tinted band around this box
              </p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  density: {
    caption:
      "The same list at three row heights. Compact fits more on screen and suits scanning many rows. Comfortable gives larger, easier targets. Sizes follow the small, medium, and large table rows documented by Carbon.",
    content: (
      <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-3">
        {densities.map(({ label, row }) => (
          <Panel key={label} title={label} className="p-0">
            <ul className="divide-foreground/10 divide-y">
              {densityItems.map((item) => (
                <li
                  key={item}
                  className={cn(
                    "text-foreground flex items-center px-3 text-sm",
                    row,
                  )}
                >
                  {item}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    ),
  },
} satisfies Record<string, { caption: string; content: ReactNode }>;

type HierarchyDemoProps = {
  variant: keyof typeof demos;
};

export function HierarchyDemo({ variant }: HierarchyDemoProps) {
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
