import type { ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type TileProps = {
  label: string;
  hint?: string;
  className?: string;
  children?: ReactNode;
};

function Tile({ label, hint, className, children }: TileProps) {
  return (
    <div
      className={cn(
        "bg-secondary ring-foreground/10 flex min-w-0 flex-col justify-end gap-1 rounded-lg p-3 ring-1",
        className,
      )}
    >
      {children}
      <span className="text-foreground text-sm font-medium">{label}</span>
      {hint ? (
        <span className="text-muted-foreground font-mono text-xs">{hint}</span>
      ) : null}
    </div>
  );
}

const accentTile = "bg-primary/10 ring-primary/40";

const cardNames = [
  "Blog starter",
  "Docs site",
  "Online store",
  "Admin dashboard",
  "Portfolio",
  "Chat app",
];

const masonryHeights = [
  "h-24",
  "h-36",
  "h-28",
  "h-40",
  "h-20",
  "h-32",
  "h-28",
  "h-24",
];

const barHeights = [40, 62, 48, 78, 66, 92];

const demos = {
  column: {
    caption:
      "Column grid. 12 columns on wide containers, 4 on narrow ones. Every block starts and ends on a column line.",
    content: (
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-4 gap-3 @xl:grid-cols-12"
        >
          {Array.from({ length: 12 }, (_, index) => (
            <div
              key={index}
              className={cn(
                "bg-primary/10 rounded-sm",
                index >= 4 && "hidden @xl:block",
              )}
            />
          ))}
        </div>
        <div className="relative grid grid-cols-4 gap-3 py-3 @xl:grid-cols-12">
          <Tile
            label="Headline and intro"
            hint="span 7"
            className="col-span-4 min-h-28 @xl:col-span-7"
          />
          <Tile
            label="Supporting image"
            hint="span 5"
            className="col-span-4 min-h-28 @xl:col-span-5"
          />
          <Tile
            label="Point one"
            hint="span 4"
            className="col-span-4 min-h-20"
          />
          <Tile
            label="Point two"
            hint="span 4"
            className="col-span-4 min-h-20"
          />
          <Tile
            label="Point three"
            hint="span 4"
            className="col-span-4 min-h-20"
          />
        </div>
      </div>
    ),
  },
  card: {
    caption:
      "Card grid. Equal cards. The number of columns comes from the space available: 2 on narrow containers, 3 on wide ones.",
    content: (
      <ul className="grid grid-cols-2 gap-3 @2xl:grid-cols-3">
        {cardNames.map((name) => (
          <li key={name} className="min-w-0">
            <Tile label={name} className="h-full">
              <div
                aria-hidden="true"
                className="bg-background/60 mb-2 aspect-video rounded-md"
              />
            </Tile>
          </li>
        ))}
      </ul>
    ),
  },
  modular: {
    caption:
      "Modular grid. Columns and fixed-height rows make equal modules. A block can join two modules, never half of one.",
    content: (
      <div className="grid auto-rows-[5.5rem] grid-cols-2 gap-3 @xl:grid-cols-4">
        <Tile label="Revenue" hint="2 × 1" className="col-span-2" />
        <Tile label="Orders" hint="1 × 1" />
        <Tile label="Refunds" hint="1 × 1" />
        <Tile label="Visitors" hint="1 × 1" />
        <Tile label="Sign-ups" hint="1 × 1" />
        <Tile label="Top pages" hint="2 × 1" className="col-span-2" />
      </div>
    ),
  },
  hierarchical: {
    caption:
      "Hierarchical grid. The most important story gets the largest area. Smaller stories share the rest.",
    content: (
      <div className="grid grid-cols-1 gap-3 @xl:grid-cols-6">
        <Tile
          label="Lead story"
          hint="4 columns, 2 rows"
          className={cn("min-h-40 @xl:col-span-4 @xl:row-span-2", accentTile)}
        />
        <Tile
          label="Second story"
          hint="2 columns"
          className="min-h-24 @xl:col-span-2"
        />
        <Tile
          label="Third story"
          hint="2 columns"
          className="min-h-24 @xl:col-span-2"
        />
        <Tile label="Brief" hint="2 columns" className="@xl:col-span-2" />
        <Tile label="Brief" hint="2 columns" className="@xl:col-span-2" />
        <Tile label="Brief" hint="2 columns" className="@xl:col-span-2" />
      </div>
    ),
  },
  bento: {
    caption:
      "Bento grid. One 2 × 2 tile, one 2 × 1 tile, and two 1 × 1 tiles on a 4-column grid. On narrow containers it becomes 2 columns.",
    content: (
      <div className="grid grid-cols-2 gap-3 @xl:auto-rows-[8rem] @xl:grid-cols-4">
        <Tile
          label="Instant previews"
          hint="2 × 2"
          className={cn(
            "col-span-2 min-h-48 @xl:row-span-2 @xl:min-h-0",
            accentTile,
          )}
        >
          <div aria-hidden="true" className="mb-auto flex h-20 items-end gap-2">
            {barHeights.map((height) => (
              <span
                key={height}
                className="bg-primary/70 w-4 rounded-sm"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </Tile>
        <Tile
          label="Analytics"
          hint="2 × 1"
          className="col-span-2 min-h-28 @xl:min-h-0"
        />
        <Tile label="Audit log" hint="1 × 1" className="min-h-28 @xl:min-h-0" />
        <Tile
          label="Edge network"
          hint="1 × 1"
          className="min-h-28 @xl:min-h-0"
        />
      </div>
    ),
  },
  masonry: {
    caption:
      "Masonry with grid lanes. Browsers that support display: grid-lanes pack each item into the shortest column. Other browsers show a normal grid with gaps under short items.",
    content: (
      <div className="grid grid-cols-2 items-start gap-3 supports-[display:grid-lanes]:[display:grid-lanes] @xl:grid-cols-3">
        {masonryHeights.map((height, index) => (
          <Tile key={index} label={`Item ${index + 1}`} className={height} />
        ))}
      </div>
    ),
  },
  "holy-grail": {
    caption:
      "Holy grail layout. Header and footer span the full width. Navigation, main content, and a sidebar sit in three columns, and stack on narrow containers.",
    content: (
      <div className="grid grid-cols-1 gap-3 @xl:grid-cols-[9rem_1fr_9rem]">
        <Tile label="Header" hint="header" className="@xl:col-span-3" />
        <Tile label="Navigation" hint="nav" className="min-h-16 @xl:min-h-40" />
        <Tile
          label="Main content"
          hint="main"
          className={cn("min-h-40", accentTile)}
        />
        <Tile label="Sidebar" hint="aside" className="min-h-16 @xl:min-h-40" />
        <Tile label="Footer" hint="footer" className="@xl:col-span-3" />
      </div>
    ),
  },
} satisfies Record<string, { caption: string; content: ReactNode }>;

type LayoutTypeDemoProps = {
  variant: keyof typeof demos;
};

export function LayoutTypeDemo({ variant }: LayoutTypeDemoProps) {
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
