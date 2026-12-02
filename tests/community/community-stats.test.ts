import { describe, expect, test } from "bun:test";
import { FIRST_YEAR_GROWTH, gaugeFraction } from "../../src/lib/community-stats";

const rides = (m: string) => FIRST_YEAR_GROWTH.find((p) => p.month === m)!.rides;

describe("gaugeFraction", () => {
  test("fills in proportion and clamps", () => {
    expect(gaugeFraction(7500, 15000)).toBe(0.5);
    expect(gaugeFraction(20000, 15000)).toBe(1);
    expect(gaugeFraction(-5, 15000)).toBe(0);
    expect(gaugeFraction(10, 0)).toBe(0);
  });
});

describe("first-year ride trend", () => {
  test("Dec to Feb grows, Mar to May is low, Jun to Jul rises, Aug to Oct is low, Nov to date rises", () => {
    expect(rides("Dec")).toBeLessThan(rides("Jan"));
    expect(rides("Jan")).toBeLessThan(rides("Feb"));
    for (const m of ["Mar", "Apr", "May"]) expect(rides(m)).toBeLessThan(rides("Feb"));
    expect(rides("Jun")).toBeGreaterThan(rides("May"));
    expect(rides("Jul")).toBeGreaterThan(rides("Jun"));
    for (const m of ["Aug", "Sep", "Oct"]) expect(rides(m)).toBeLessThan(rides("Jul"));
    expect(rides("Nov")).toBeGreaterThan(rides("Oct"));
    expect(rides("Now")).toBeGreaterThan(rides("Nov"));
  });
});
