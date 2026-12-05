"use client";

import { useId, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";

const gapOptions = [
  { className: "gap-2", px: 8 },
  { className: "gap-4", px: 16 },
  { className: "gap-6", px: 24 },
  { className: "gap-8", px: 32 },
] as const;

const controlClass =
  "border-input bg-background text-foreground focus-visible:ring-ring min-h-10 w-full rounded-md border px-2 text-sm focus-visible:ring-2 focus-visible:outline-none";

export function LayoutDemo() {
  const id = useId();
  const [columns, setColumns] = useState(12);
  const [gapIndex, setGapIndex] = useState(1);
  const [requestedSpan, setRequestedSpan] = useState(6);

  const gap = gapOptions[gapIndex];
  const span = Math.min(requestedSpan, columns);

  return (
    <figure className="not-prose my-6">
      <Card className="bg-muted ring-border/40">
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${id}-columns`} className="text-xs font-medium">
                Columns: {columns}
              </label>
              <input
                id={`${id}-columns`}
                type="range"
                min={2}
                max={12}
                step={1}
                value={columns}
                onChange={(event) => setColumns(Number(event.target.value))}
                className="accent-primary min-h-10 w-full"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${id}-gap`} className="text-xs font-medium">
                Gutter (gap)
              </label>
              <select
                id={`${id}-gap`}
                value={gapIndex}
                onChange={(event) => setGapIndex(Number(event.target.value))}
                className={controlClass}
              >
                {gapOptions.map((option, index) => (
                  <option key={option.className} value={index}>
                    {option.px}px
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${id}-span`} className="text-xs font-medium">
                Item 1 spans: {span}
              </label>
              <input
                id={`${id}-span`}
                type="range"
                min={1}
                max={columns}
                step={1}
                value={span}
                onChange={(event) =>
                  setRequestedSpan(Number(event.target.value))
                }
                className="accent-primary min-h-10 w-full"
              />
            </div>
          </div>

          <div
            className={`grid ${gap.className}`}
            style={{
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: columns }, (_, index) => (
              <div
                key={index}
                className="bg-background border-primary/40 text-foreground flex min-h-12 min-w-0 items-center justify-center rounded-md border font-mono text-xs"
                style={index === 0 ? { gridColumn: `span ${span}` } : undefined}
              >
                {index + 1}
              </div>
            ))}
          </div>

          <p aria-live="polite" aria-atomic="true" className="text-sm">
            <span className="text-muted-foreground">Prompt phrase: </span>
            {columns}-column grid, {gap.px}px gutters, the first item spans{" "}
            {span} {span === 1 ? "column" : "columns"}.
          </p>
        </CardContent>
      </Card>
      <figcaption className="text-muted-foreground mt-2 text-xs">
        Change the column count, the gutter, and the span. The prompt phrase
        under the grid describes what you see.
      </figcaption>
    </figure>
  );
}
