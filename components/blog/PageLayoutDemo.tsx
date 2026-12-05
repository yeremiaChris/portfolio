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

const header = <Block label="Header" className="shrink-0" />;

const demos = {
  "single-column": {
    caption:
      "Single column. One centered column with a capped width. On a phone it fills the screen minus small margins.",
    content: (
      <Pair
        wide={
          <>
            {header}
            <Block
              label="Article, capped width"
              accent
              className="mx-auto w-1/2 flex-1"
            >
              <Lines count={6} />
            </Block>
          </>
        }
        phone={
          <>
            {header}
            <Block label="Article" accent className="flex-1">
              <Lines count={8} />
            </Block>
          </>
        }
      />
    ),
  },
  sidebar: {
    caption:
      "Sidebar and content. A narrow, fixed-width sidebar beside a flexible main column. On a phone the sidebar moves into a menu or stacks above the content.",
    content: (
      <Pair
        wide={
          <>
            {header}
            <div className="flex min-h-0 flex-1 gap-1.5">
              <Block label="Sidebar" className="w-1/4 shrink-0" />
              <Block label="Main content" accent className="flex-1">
                <Lines count={5} />
              </Block>
            </div>
          </>
        }
        phone={
          <>
            <Block label="Header + menu button" className="shrink-0" />
            <Block label="Main content" accent className="flex-1">
              <Lines count={6} />
            </Block>
          </>
        }
      />
    ),
  },
  split: {
    caption:
      "Split screen. Two halves of the full viewport with equal weight, often a form beside an image or proof. On a phone the task half stays and the other half is dropped or moved below.",
    content: (
      <Pair
        wide={
          <div className="flex flex-1 gap-1.5">
            <Block
              label="Sign-in form"
              accent
              className="flex-1 justify-center"
            >
              <Lines count={3} />
            </Block>
            <Block label="Image or testimonial" className="flex-1" />
          </div>
        }
        phone={
          <Block label="Sign-in form" accent className="flex-1 justify-center">
            <Lines count={3} />
          </Block>
        }
      />
    ),
  },
  "app-shell": {
    caption:
      "App shell. A persistent top bar and side navigation frame a work area that changes per page. On a phone the side navigation becomes a bottom bar or a drawer.",
    content: (
      <Pair
        wide={
          <>
            <Block label="Top bar" className="shrink-0" />
            <div className="flex min-h-0 flex-1 gap-1.5">
              <Block label="Side nav" className="w-1/5 shrink-0" />
              <div className="grid flex-1 grid-cols-3 grid-rows-2 gap-1.5">
                <Block label="Work area" accent className="col-span-3" />
                <Block accent />
                <Block accent />
                <Block accent />
              </div>
            </div>
          </>
        }
        phone={
          <>
            <Block label="Top bar" className="shrink-0" />
            <Block label="Work area" accent className="flex-1" />
            <Block label="Bottom bar" className="shrink-0" />
          </>
        }
      />
    ),
  },
  "list-detail": {
    caption:
      "List-detail. A list on one side and the selected item's details on the other. On a phone only one pane shows at a time: the list, then the detail with a Back button.",
    content: (
      <Pair
        wide={
          <div className="flex flex-1 gap-1.5">
            <div className="flex w-1/3 shrink-0 flex-col gap-1.5">
              <Block label="Item, selected" accent />
              <Block label="Item" />
              <Block label="Item" />
              <Block label="Item" />
            </div>
            <Block label="Detail of selected item" className="flex-1">
              <Lines count={5} />
            </Block>
          </div>
        }
        phone={
          <>
            <Block label="List" className="shrink-0" />
            <Block label="Item" accent />
            <Block label="Item" />
            <Block label="Item" />
            <Block label="Tap opens detail" className="mt-auto" />
          </>
        }
      />
    ),
  },
  feed: {
    caption:
      "Feed. A long, scrolling stream of similar items, newest or most relevant first. It is often one column; some feeds add columns on wide screens.",
    content: (
      <Pair
        wide={
          <>
            {header}
            <div className="mx-auto flex w-1/2 flex-1 flex-col gap-1.5">
              <Block label="Post" accent>
                <Lines count={2} />
              </Block>
              <Block label="Post" accent>
                <Lines count={2} />
              </Block>
              <Block label="Post" accent>
                <Lines count={2} />
              </Block>
            </div>
          </>
        }
        phone={
          <>
            {header}
            <Block label="Post" accent>
              <Lines count={2} />
            </Block>
            <Block label="Post" accent>
              <Lines count={2} />
            </Block>
            <Block label="Post" accent>
              <Lines count={2} />
            </Block>
          </>
        }
      />
    ),
  },
  "supporting-pane": {
    caption:
      "Supporting pane. The main content takes most of the width and a fixed-width pane shows related tools or information. On a phone the pane moves below the main content or into a bottom sheet.",
    content: (
      <Pair
        wide={
          <>
            {header}
            <div className="flex min-h-0 flex-1 gap-1.5">
              <Block label="Main content" accent className="flex-1">
                <Lines count={5} />
              </Block>
              <Block label="Supporting pane" className="w-1/3 shrink-0">
                <Lines count={3} />
              </Block>
            </div>
          </>
        }
        phone={
          <>
            {header}
            <Block label="Main content" accent className="flex-1">
              <Lines count={4} />
            </Block>
            <Block label="Supporting pane" className="shrink-0" />
          </>
        }
      />
    ),
  },
  "full-bleed": {
    caption:
      "Full-bleed and breakout. Text stays in a readable column, while chosen images or bands run edge to edge, or break out a little wider than the text.",
    content: (
      <Pair
        wide={
          <>
            <Block className="mx-auto w-1/2 shrink-0">
              <Lines count={2} />
            </Block>
            <Block label="Full-bleed image" accent className="-mx-2 flex-1" />
            <Block label="Breakout" className="mx-auto w-3/4 shrink-0" />
            <Block className="mx-auto w-1/2 shrink-0">
              <Lines count={2} />
            </Block>
          </>
        }
        phone={
          <>
            <Block className="shrink-0">
              <Lines count={2} />
            </Block>
            <Block label="Full-bleed" accent className="-mx-2 flex-1" />
            <Block className="shrink-0">
              <Lines count={3} />
            </Block>
          </>
        }
      />
    ),
  },
  sticky: {
    caption:
      "Sticky header and footer. The bars stay in place while the content scrolls beneath them. Keep them short, so most of the screen is content.",
    content: (
      <Pair
        wide={
          <>
            <Block label="Sticky header" accent className="shrink-0" />
            <Block label="Content scrolls" className="flex-1">
              <Lines count={6} />
            </Block>
          </>
        }
        phone={
          <>
            <Block label="Sticky header" accent className="shrink-0" />
            <Block label="Content scrolls" className="flex-1">
              <Lines count={5} />
            </Block>
            <Block label="Sticky action bar" accent className="shrink-0" />
          </>
        }
      />
    ),
  },
  drawer: {
    caption:
      "Off-canvas drawer. On a wide screen the navigation can stay visible. On a phone it slides in over the page, the page behind is dimmed and inactive, and Escape or a close button dismisses it.",
    content: (
      <Pair
        wide={
          <>
            {header}
            <div className="flex min-h-0 flex-1 gap-1.5">
              <Block label="Nav" className="w-1/4 shrink-0" />
              <Block label="Main content" className="flex-1">
                <Lines count={5} />
              </Block>
            </div>
          </>
        }
        phone={
          <>
            {header}
            <Block label="Main content" className="flex-1">
              <Lines count={6} />
            </Block>
            <div
              aria-hidden="true"
              className="bg-background/70 absolute inset-0"
            />
            <Block
              label="Drawer"
              accent
              className="bg-card absolute inset-y-2 left-2 w-3/4"
            >
              <Lines count={4} />
            </Block>
          </>
        }
      />
    ),
  },
} satisfies Record<string, { caption: string; content: ReactNode }>;

type PageLayoutDemoProps = {
  variant: keyof typeof demos;
};

export function PageLayoutDemo({ variant }: PageLayoutDemoProps) {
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
