import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HistoryChart, pointTooltip } from "../components/HistoryChart";

describe("pointTooltip", () => {
  it("shows the exact timestamp, percentage and basis points", () => {
    expect(pointTooltip({ t: 1_700_000_000, bps: 10_235 })).toEqual({
      date: "2023-11-14 22:13:20 UTC",
      percent: "102.35%",
      bps: "10235 bps",
    });
  });
});

describe("HistoryChart tooltips", () => {
  const points = [{ t: 1_700_000_000, bps: 10_000 }, { t: 1_700_086_400, bps: 10_235 }];

  it("renders keyboard-focusable hit targets with exact values", () => {
    const html = renderToStaticMarkup(createElement(HistoryChart, { points }));
    expect(html).toContain('class="chart-hit"');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain("2023-11-14 22:13:20 UTC: 102.35% (10235 bps)");
    expect(html).toContain('aria-live="polite"');
  });

  it("has no visible tooltip until a point is hovered or focused", () => {
    const html = renderToStaticMarkup(createElement(HistoryChart, { points }));
    expect(html).not.toContain('class="chart-tooltip"');
  });
});
