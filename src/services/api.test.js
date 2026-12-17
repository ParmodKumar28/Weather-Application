import { describe, expect, it } from "vitest";
import { buildCityFilter } from "./api";

describe("buildCityFilter", () => {
  it("filters by Indian state", () => {
    expect(buildCityFilter("punjab")).toBe('admin1_code="23" and country_code="IN"');
  });

  it("filters by country name or short form", () => {
    expect(buildCityFilter("Japan")).toBe('country_code="JP"');
    expect(buildCityFilter("uk")).toBe('country_code="GB"');
  });

  it("searches text and strips characters that could break out of the query", () => {
    expect(buildCityFilter('pune" or "1')).toBe('search("pune  or  1")');
  });
});
