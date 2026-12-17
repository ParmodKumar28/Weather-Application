import { describe, expect, it } from "vitest";
import { formatCoordinates, formatLocalTime, formatPopulation, formatWindDirection } from "./format";

describe("formatPopulation", () => {
  it("shortens large numbers", () => {
    expect(formatPopulation(12691836)).toBe("12.69M");
    expect(formatPopulation(446000)).toBe("446k");
    expect(formatPopulation(950)).toBe("950");
  });

  it("shows a dash when unknown", () => {
    expect(formatPopulation(0)).toBe("-");
    expect(formatPopulation(undefined)).toBe("-");
  });
});

describe("formatCoordinates", () => {
  it("uses the right hemisphere", () => {
    expect(formatCoordinates("-33.87", "151.21")).toBe("33.87° S, 151.21° E");
    expect(formatCoordinates(40.71, -74.01)).toBe("40.71° N, 74.01° W");
  });

  it("returns nothing for invalid input", () => {
    expect(formatCoordinates("abc", "1")).toBe("");
  });
});

it("reads local time without converting timezones", () => {
  expect(formatLocalTime("2026-01-01T06:30")).toBe("06:30");
});

it("maps degrees to compass points, wrapping at north", () => {
  expect(formatWindDirection(0)).toBe("N");
  expect(formatWindDirection(315)).toBe("NW");
  expect(formatWindDirection(359)).toBe("N");
});
