import type { ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type BlockProps = {
  label?: string;
  accent?: boolean;
  className?: string;
  children?: ReactNode;
};

function Block({ label, accent, className, children }: BlockProps) {
  return (
    <div
      className={cn(
        "text-muted-foreground flex min-w-0 flex-col gap-1.5 rounded-md p-2 text-xs ring-1",
        accent
          ? "bg-primary/10 ring-primary/40 text-foreground"
          : "bg-secondary ring-foreground/10",
        className,
      )}
    >
      {label ? <span className="truncate">{label}</span> : null}
      {children}
    </div>
  );
}

function Lines({ count = 3 }: { count?: number }) {
  return (
    <span aria-hidden="true" className="flex flex-col gap-1">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className="bg-foreground/15 block h-1.5 rounded-full last:w-2/3"
        />
      ))}
    </span>
  );
}

function Media({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("bg-foreground/10 block rounded-md", className)}
    />
  );
}

type FrameProps = {
  label: string;
  className?: string;
  children: ReactNode;
};

function Frame({ label, className, children }: FrameProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <p className="text-muted-foreground text-xs font-medium">{label}</p>
      <div
        className={cn(
          "bg-background ring-foreground/15 relative flex h-60 flex-col gap-1.5 overflow-hidden rounded-lg p-2 ring-1",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

function Pair({ wide, phone }: { wide: ReactNode; phone: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-4 @xl:grid-cols-[minmax(0,1fr)_10rem]">
      <Frame label="Wide screen">{wide}</Frame>
      <Frame label="Phone" className="mx-auto w-full max-w-48">
        {phone}
      </Frame>
    </div>
  );
}

function Duo({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-4 @xl:grid-cols-2">{children}</div>
  );
}

function Button({ label, accent }: { label: string; accent?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-md px-2 py-1 text-xs ring-1",
        accent
          ? "bg-primary text-primary-foreground ring-primary"
          : "bg-background text-foreground ring-foreground/20",
      )}
    >
      {label}
    </span>
  );
}

function Scrim() {
  return (
    <div aria-hidden="true" className="bg-background/70 absolute inset-0" />
  );
}

function Row({ mediaFirst }: { mediaFirst: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-1 items-center gap-2",
        mediaFirst ? "flex-row" : "flex-row-reverse",
      )}
    >
      <Media className="h-full w-1/2" />
      <div className="flex w-1/2 flex-col gap-1">
        <Lines count={2} />
      </div>
    </div>
  );
}

const tableHeader = ["Name", "Status", "Owner", "Updated"];

const primitives = [
  {
    name: "Stack",
    diagram: (
      <div className="flex flex-col gap-1">
        <Media className="h-3" />
        <Media className="h-3" />
        <Media className="h-3" />
      </div>
    ),
  },
  {
    name: "Cluster",
    diagram: (
      <div className="flex flex-wrap gap-1">
        {["w-6", "w-10", "w-8", "w-5", "w-9", "w-7"].map((width, index) => (
          <Media key={index} className={cn("h-3", width)} />
        ))}
      </div>
    ),
  },
  {
    name: "Center",
    diagram: (
      <div className="ring-foreground/10 rounded-md px-4 py-1 ring-1">
        <Media className="mx-auto h-9 w-2/3" />
      </div>
    ),
  },
  {
    name: "Cover",
    diagram: (
      <div className="ring-foreground/10 flex h-11 flex-col justify-between rounded-md p-1 ring-1">
        <Media className="h-1.5 w-1/3" />
        <Media className="bg-primary/30 mx-auto h-3 w-2/3" />
        <Media className="h-1.5 w-1/4" />
      </div>
    ),
  },
  {
    name: "Switcher",
    diagram: (
      <div className="flex gap-1">
        <Media className="h-11 flex-1" />
        <Media className="h-11 flex-1" />
        <Media className="h-11 flex-1" />
      </div>
    ),
  },
  {
    name: "Reel",
    diagram: (
      <div className="flex gap-1 overflow-hidden">
        <Media className="h-11 w-2/5 shrink-0" />
        <Media className="h-11 w-2/5 shrink-0" />
        <Media className="h-11 w-2/5 shrink-0" />
      </div>
    ),
  },
  {
    name: "Frame",
    diagram: <Media className="mx-auto aspect-video h-11" />,
  },
  {
    name: "Sidebar",
    diagram: (
      <div className="flex gap-1">
        <Media className="h-11 w-1/4" />
        <Media className="bg-primary/30 h-11 flex-1" />
      </div>
    ),
  },
];

const demos = {
  hero: {
    caption:
      "Hero. One headline, one supporting line, one primary action and at most one secondary action, next to or above one visual. On a phone the parts stack and the primary action stays in the first screen.",
    content: (
      <Pair
        wide={
          <>
            <Block label="Header" className="shrink-0" />
            <div className="flex flex-1 items-center gap-3 px-2">
              <div className="flex w-1/2 flex-col gap-2">
                <span className="text-foreground text-sm font-semibold">
                  Headline
                </span>
                <Lines count={2} />
                <div className="flex gap-1.5">
                  <Button label="Primary" accent />
                  <Button label="Secondary" />
                </div>
              </div>
              <Media className="h-4/5 w-1/2" />
            </div>
          </>
        }
        phone={
          <>
            <Block label="Header" className="shrink-0" />
            <div className="flex flex-col items-center gap-2 pt-2 text-center">
              <span className="text-foreground text-sm font-semibold">
                Headline
              </span>
              <Lines count={2} />
              <Button label="Primary" accent />
            </div>
            <Media className="mt-1 flex-1" />
          </>
        }
      />
    ),
  },
  zigzag: {
    caption:
      "Zigzag and aligned rows. Left: the image swaps sides on every row. Right: images stay on one side. NN/g found both work when images carry information, and aligned rows scan better when images are decorative.",
    content: (
      <Duo>
        <Frame label="Alternating (zigzag)">
          <Row mediaFirst />
          <Row mediaFirst={false} />
          <Row mediaFirst />
        </Frame>
        <Frame label="Aligned">
          <Row mediaFirst />
          <Row mediaFirst />
          <Row mediaFirst />
        </Frame>
      </Duo>
    ),
  },
  "cards-table": {
    caption:
      "Cards and a table. Cards suit browsing a few varied items with images. A table suits scanning, sorting, and comparing many items on the same attributes.",
    content: (
      <Duo>
        <Frame label="Cards">
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {[0, 1, 2, 3].map((index) => (
              <Block key={index} className="p-1.5">
                <Media className="h-8" />
                <Lines count={2} />
              </Block>
            ))}
          </div>
        </Frame>
        <Frame label="Table">
          <div className="text-foreground border-foreground/15 grid grid-cols-4 gap-1 border-b pb-1 text-xs font-medium">
            {tableHeader.map((cell) => (
              <span key={cell} className="truncate">
                {cell}
              </span>
            ))}
          </div>
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <div
              key={row}
              aria-hidden="true"
              className="border-foreground/10 grid grid-cols-4 items-center gap-1 border-b py-1.5"
            >
              {tableHeader.map((cell) => (
                <span
                  key={cell}
                  className="bg-foreground/15 block h-1.5 w-3/4 rounded-full"
                />
              ))}
            </div>
          ))}
        </Frame>
      </Duo>
    ),
  },
  timeline: {
    caption:
      "Timeline. Dated entries in order along one line. On a wide screen the date sits in its own column. On a phone the date moves above each entry and the line stays on the left.",
    content: (
      <Pair
        wide={
          <ol className="flex flex-1 flex-col gap-2">
            {["4 Dec", "3 Dec", "28 Nov"].map((date, index) => (
              <li key={date} className="flex flex-1 gap-2">
                <span className="text-muted-foreground w-12 shrink-0 pt-1 text-right text-xs">
                  {date}
                </span>
                <span className="relative flex w-3 shrink-0 justify-center">
                  <span
                    aria-hidden="true"
                    className="bg-foreground/15 absolute inset-y-0 w-px"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative mt-1.5 size-2.5 rounded-full",
                      index === 0 ? "bg-primary" : "bg-foreground/30",
                    )}
                  />
                </span>
                <Block label="Entry" accent={index === 0} className="flex-1">
                  <Lines count={2} />
                </Block>
              </li>
            ))}
          </ol>
        }
        phone={
          <ol className="border-foreground/15 ml-1 flex flex-1 flex-col gap-2 border-l pl-2">
            {["4 Dec", "3 Dec", "28 Nov"].map((date, index) => (
              <li key={date} className="flex flex-col gap-1">
                <span className="text-muted-foreground text-xs">{date}</span>
                <Block accent={index === 0}>
                  <Lines count={2} />
                </Block>
              </li>
            ))}
          </ol>
        }
      />
    ),
  },
  pricing: {
    caption:
      "Pricing cards. Two to four plans side by side with the same parts in the same order: name, price, short summary, one action, and key features. One plan may be marked as recommended. On a phone the cards stack.",
    content: (
      <Pair
        wide={
          <div className="grid flex-1 grid-cols-3 gap-1.5">
            {["Free", "Pro", "Team"].map((plan) => (
              <Block key={plan} accent={plan === "Pro"} className="items-start">
                <span className="text-foreground font-medium">{plan}</span>
                {plan === "Pro" ? (
                  <span className="text-foreground text-xs">Recommended</span>
                ) : null}
                <span className="bg-foreground/25 block h-3 w-1/2 rounded-sm" />
                <Button label="Choose" accent={plan === "Pro"} />
                <div className="w-full pt-1">
                  <Lines count={4} />
                </div>
              </Block>
            ))}
          </div>
        }
        phone={
          <>
            {["Free", "Pro"].map((plan) => (
              <Block
                key={plan}
                accent={plan === "Pro"}
                className="shrink-0 items-start"
              >
                <span className="text-foreground font-medium">{plan}</span>
                <span className="bg-foreground/25 block h-3 w-1/2 rounded-sm" />
                <Button label="Choose" accent={plan === "Pro"} />
                <div className="w-full">
                  <Lines count={2} />
                </div>
              </Block>
            ))}
          </>
        }
      />
    ),
  },
  comparison: {
    caption:
      "Comparison table. Plans or products are columns and features are rows. The header row stays visible while scrolling. On a phone, show about two columns next to a sticky feature column, and let a cut-off column signal there is more to the side.",
    content: (
      <Pair
        wide={
          <>
            <div className="bg-primary/10 ring-primary/40 text-foreground grid shrink-0 grid-cols-4 gap-1 rounded-md p-1.5 text-xs font-medium ring-1">
              <span>Feature</span>
              <span>Free</span>
              <span>Pro</span>
              <span>Team</span>
            </div>
            {[0, 1, 2, 3, 4, 5].map((row) => (
              <div
                key={row}
                aria-hidden="true"
                className={cn(
                  "grid grid-cols-4 items-center gap-1 rounded-sm px-1.5 py-1.5",
                  row % 2 === 0 && "bg-secondary",
                )}
              >
                <span className="bg-foreground/20 block h-1.5 w-4/5 rounded-full" />
                <span className="bg-foreground/15 block size-2 rounded-full" />
                <span className="bg-foreground/15 block size-2 rounded-full" />
                <span className="bg-foreground/15 block size-2 rounded-full" />
              </div>
            ))}
          </>
        }
        phone={
          <>
            <div className="bg-primary/10 ring-primary/40 text-foreground grid w-max shrink-0 grid-cols-[3.5rem_repeat(3,3rem)] gap-1 rounded-md p-1.5 text-xs font-medium ring-1">
              <span>Feature</span>
              <span>Free</span>
              <span>Pro</span>
              <span>Team</span>
            </div>
            {[0, 1, 2, 3, 4, 5].map((row) => (
              <div
                key={row}
                aria-hidden="true"
                className={cn(
                  "grid w-max grid-cols-[3.5rem_repeat(3,3rem)] items-center gap-1 rounded-sm px-1.5 py-1.5",
                  row % 2 === 0 && "bg-secondary",
                )}
              >
                <span className="bg-foreground/20 block h-1.5 w-4/5 rounded-full" />
                <span className="bg-foreground/15 block size-2 rounded-full" />
                <span className="bg-foreground/15 block size-2 rounded-full" />
                <span className="bg-foreground/15 block size-2 rounded-full" />
              </div>
            ))}
          </>
        }
      />
    ),
  },
  gallery: {
    caption:
      "Gallery. Every image is visible at once in a grid with one shared aspect ratio, so the page does not jump while images load. On a phone the grid drops to two columns.",
    content: (
      <Pair
        wide={
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 12 }, (_, index) => (
              <Media key={index} className="aspect-[4/3]" />
            ))}
          </div>
        }
        phone={
          <div className="grid grid-cols-2 gap-1.5">
            {Array.from({ length: 10 }, (_, index) => (
              <Media key={index} className="aspect-[4/3]" />
            ))}
          </div>
        }
      />
    ),
  },
  carousel: {
    caption:
      "Carousel, static state. Slides sit in one row and the next slide is cut off at the edge to show there is more. Previous and next buttons and a slide position are always visible. If it moves on its own, a Pause button comes first.",
    content: (
      <Pair
        wide={
          <>
            <div className="flex min-h-0 flex-1 gap-1.5 overflow-hidden">
              <Block label="Slide 1 of 5" accent className="w-2/5 shrink-0">
                <Media className="flex-1" />
              </Block>
              <Block label="Slide 2" className="w-2/5 shrink-0">
                <Media className="flex-1" />
              </Block>
              <Block label="Slide 3" className="w-2/5 shrink-0">
                <Media className="flex-1" />
              </Block>
            </div>
            <div className="flex shrink-0 items-center justify-between">
              <Button label="Pause" />
              <div className="flex gap-1.5">
                <Button label="Previous" />
                <Button label="Next" />
              </div>
            </div>
          </>
        }
        phone={
          <>
            <div className="flex min-h-0 flex-1 gap-1.5 overflow-hidden">
              <Block label="1 of 5" accent className="w-4/5 shrink-0">
                <Media className="flex-1" />
              </Block>
              <Block className="w-4/5 shrink-0">
                <Media className="flex-1" />
              </Block>
            </div>
            <div className="flex shrink-0 justify-end gap-1.5">
              <Button label="Prev" />
              <Button label="Next" />
            </div>
          </>
        }
      />
    ),
  },
  tabs: {
    caption:
      "Tabs, first tab selected. One row of short labels on top, one panel below, and only the selected panel is shown. Arrow keys move between tabs. On a phone keep labels short or switch to an accordion.",
    content: (
      <Pair
        wide={
          <>
            <div className="border-foreground/15 flex shrink-0 gap-3 border-b text-xs">
              <span className="border-primary text-foreground -mb-px border-b-2 pb-1.5 font-medium">
                Overview
              </span>
              <span className="text-muted-foreground pb-1.5">Specs</span>
              <span className="text-muted-foreground pb-1.5">Reviews</span>
              <span className="text-muted-foreground pb-1.5">Support</span>
            </div>
            <Block label="Overview panel" accent className="flex-1">
              <Lines count={5} />
            </Block>
          </>
        }
        phone={
          <>
            <div className="border-foreground/15 flex shrink-0 gap-2 border-b text-xs">
              <span className="border-primary text-foreground -mb-px border-b-2 pb-1.5 font-medium">
                Info
              </span>
              <span className="text-muted-foreground pb-1.5">Specs</span>
              <span className="text-muted-foreground pb-1.5">Help</span>
            </div>
            <Block label="Info panel" accent className="flex-1">
              <Lines count={6} />
            </Block>
          </>
        }
      />
    ),
  },
  accordion: {
    caption:
      "Accordion, second section open. Each heading is a button that shows or hides its section, and the icon shows the state. The other sections stay one line tall, so the whole list stays visible.",
    content: (
      <Pair
        wide={
          <>
            {["Shipping", "Returns", "Warranty", "Payment"].map((title) => (
              <Block
                key={title}
                accent={title === "Returns"}
                className={cn("shrink-0", title === "Returns" && "flex-1")}
              >
                <span className="text-foreground flex justify-between font-medium">
                  {title}
                  <span aria-hidden="true">
                    {title === "Returns" ? "−" : "+"}
                  </span>
                </span>
                {title === "Returns" ? <Lines count={4} /> : null}
              </Block>
            ))}
          </>
        }
        phone={
          <>
            {["Shipping", "Returns", "Warranty", "Payment"].map((title) => (
              <Block
                key={title}
                accent={title === "Returns"}
                className={cn("shrink-0", title === "Returns" && "flex-1")}
              >
                <span className="text-foreground flex justify-between font-medium">
                  {title}
                  <span aria-hidden="true">
                    {title === "Returns" ? "−" : "+"}
                  </span>
                </span>
                {title === "Returns" ? <Lines count={5} /> : null}
              </Block>
            ))}
          </>
        }
      />
    ),
  },
  modal: {
    caption:
      "Modal dialog, open state. The page behind is dimmed and inactive. The dialog has a title, a short message, and clear actions, with the safe choice easy to reach. On a phone it fills most of the width.",
    content: (
      <Pair
        wide={
          <>
            <Block label="Header" className="shrink-0" />
            <Block label="Page content" className="flex-1">
              <Lines count={5} />
            </Block>
            <Scrim />
            <div className="absolute inset-0 flex items-center justify-center">
              <Block accent className="bg-card w-3/5 gap-2 p-3">
                <span className="text-foreground font-medium">
                  Delete project?
                </span>
                <Lines count={2} />
                <div className="flex justify-end gap-1.5">
                  <Button label="Cancel" />
                  <Button label="Delete" accent />
                </div>
              </Block>
            </div>
          </>
        }
        phone={
          <>
            <Block label="Header" className="shrink-0" />
            <Block label="Page" className="flex-1">
              <Lines count={6} />
            </Block>
            <Scrim />
            <div className="absolute inset-0 flex items-center justify-center p-2">
              <Block accent className="bg-card w-full gap-2 p-2">
                <span className="text-foreground font-medium">Delete?</span>
                <Lines count={2} />
                <div className="flex justify-end gap-1.5">
                  <Button label="Cancel" />
                  <Button label="Delete" accent />
                </div>
              </Block>
            </div>
          </>
        }
      />
    ),
  },
  sheets: {
    caption:
      "Side sheet and bottom sheet, open state. On a wide screen a side sheet holds secondary details beside the page. On a phone a bottom sheet rises from the bottom edge with a grab handle and a visible Close button.",
    content: (
      <Pair
        wide={
          <>
            <Block label="Header" className="shrink-0" />
            <div className="flex min-h-0 flex-1 gap-1.5">
              <Block label="Page content" className="flex-1">
                <Lines count={5} />
              </Block>
              <Block label="Side sheet" accent className="w-1/3 shrink-0">
                <Lines count={4} />
              </Block>
            </div>
          </>
        }
        phone={
          <>
            <Block label="Header" className="shrink-0" />
            <Block label="Page" className="flex-1">
              <Lines count={6} />
            </Block>
            <Scrim />
            <Block
              accent
              className="bg-card absolute inset-x-2 bottom-2 h-1/2 gap-2"
            >
              <span
                aria-hidden="true"
                className="bg-foreground/30 mx-auto block h-1 w-8 rounded-full"
              />
              <span className="text-foreground flex justify-between font-medium">
                Filters
                <span>Close</span>
              </span>
              <Lines count={3} />
            </Block>
          </>
        }
      />
    ),
  },
  primitives: {
    caption:
      "Eight layout primitives named by Every Layout. Each one solves one small layout job and can be nested inside the others.",
    content: (
      <div className="grid grid-cols-2 gap-3 @xl:grid-cols-4">
        {primitives.map(({ name, diagram }) => (
          <div key={name} className="flex min-w-0 flex-col gap-1.5">
            <span className="text-foreground text-xs font-medium">{name}</span>
            <div className="bg-background ring-foreground/15 flex h-16 flex-col justify-center rounded-lg p-2 ring-1">
              {diagram}
            </div>
          </div>
        ))}
      </div>
    ),
  },
} satisfies Record<string, { caption: string; content: ReactNode }>;

type SectionPatternDemoProps = {
  variant: keyof typeof demos;
};

export function SectionPatternDemo({ variant }: SectionPatternDemoProps) {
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
