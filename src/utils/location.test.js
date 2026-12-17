import { describe, expect, it } from "vitest";
import { getLocationLabel, getRegionName, getWeatherPath } from "./location";

describe("getRegionName", () => {
  it("names Indian states and hides opaque codes elsewhere", () => {
    expect(getRegionName({ country_code: "IN", admin1_code: "23" })).toBe("Punjab");
    expect(getRegionName({ country_code: "CN", admin1_code: "23" })).toBe("");
  });
});

describe("getLocationLabel", () => {
  const labelFor = (path) => getLocationLabel(new URL(path, "http://test").searchParams);

  it("round-trips through the weather URL", () => {
    const path = getWeatherPath({
      lat: 19,
      lon: 72,
      name: "Mumbai",
      country: "India",
      countryCode: "IN",
      admin1: "16",
    });
    expect(labelFor(path)).toBe("Mumbai, Maharashtra, India");
  });

  it("falls back when there is no name", () => {
    expect(labelFor("/weather/1/2")).toBe("Selected location");
  });
});
