import { describe, expect, it } from "vitest";

import { getDiscoveryBookingUrl } from "../lib/discovery";

describe("discovery booking configuration", () => {
  it("accepts a direct HTTPS event URL from the owner's Calendly account", () => {
    const url = "https://calendly.com/emremutlujs/15min";
    expect(getDiscoveryBookingUrl(` ${url} `)).toBe(url);
  });

  it.each([
    undefined,
    "",
    "http://calendly.com/emremutlujs/15min",
    "https://calendly.com.evil.example/emremutlujs/15min",
    "https://calendly.com@evil.example/emremutlujs/15min",
    "https://calendly.com/another-account/15min",
    "https://calendly.com/emremutlujs",
    "https://calendly.com/emremutlujs/15min?name=example",
    "https://calendly.com/emremutlujs/15min#fragment",
    "https://calendly.com/emremutlujs/demo-event",
    "https://calendly.com/emremutlujs/try-on-demo-15-min",
    "https://calendly.com/emremutlujs/placeholder",
  ])("uses the contact fallback when the booking setting is %s", (value) => {
    expect(getDiscoveryBookingUrl(value)).toBeNull();
  });
});
