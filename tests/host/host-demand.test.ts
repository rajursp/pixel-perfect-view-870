import { expect, test } from "bun:test";
import { estimateHostDemand } from "../../src/lib/host-demand";

const base = { from: "Hyderabad", to: "Vijayawada", date: "2026-12-02" };

test("needs a start, a destination and a date before showing an outlook", () => {
  expect(estimateHostDemand({ ...base, from: "" })).toBeNull();
  expect(estimateHostDemand({ ...base, to: " " })).toBeNull();
  expect(estimateHostDemand({ ...base, date: "" })).toBeNull();
  expect(estimateHostDemand({ ...base, to: "hyderabad " })).toBeNull();
});

test("returns the three percentages within sensible limits", () => {
  const routes = ["Vijayawada", "Bengaluru", "Pune", "Chennai", "Warangal", "Goa"];
  for (const to of routes) {
    const outlook = estimateHostDemand({ ...base, to });
    expect(outlook).not.toBeNull();
    expect(outlook!.matchChance).toBeGreaterThanOrEqual(62);
    expect(outlook!.matchChance).toBeLessThanOrEqual(95);
    expect(outlook!.occupancy).toBeGreaterThanOrEqual(50);
    expect(outlook!.occupancy).toBeLessThanOrEqual(90);
    expect(outlook!.costSaving).toBeGreaterThanOrEqual(35);
    expect(outlook!.costSaving).toBeLessThanOrEqual(60);
  }
});

test("the same route and date always give the same outlook", () => {
  expect(estimateHostDemand(base)).toEqual(
    estimateHostDemand({ ...base, from: " hyderabad", to: "VIJAYAWADA" }),
  );
});
