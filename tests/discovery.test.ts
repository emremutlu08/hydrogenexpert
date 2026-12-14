import { describe, expect, it } from "vitest";

import { getDiscoveryBookingUrl } from "../lib/discovery";

const googleCalendarUrl = "https://calendar.app.google/BW3oxDnwBJMbtNSS6";

describe("discovery booking configuration", () => {
  it("uses the verified Google Calendar event when the setting is absent", () => {
    expect(getDiscoveryBookingUrl(undefined)).toBe(googleCalendarUrl);
  });

  it("accepts the same Google Calendar event when explicitly configured", () => {
    expect(getDiscoveryBookingUrl(googleCalendarUrl)).toBe(googleCalendarUrl);
  });

  it("accepts a direct HTTPS event URL from the owner's Calendly account", () => {
    const url = "https://calendly.com/emremutlujs/15min";
    expect(getDiscoveryBookingUrl(` ${url} `)).toBe(url);
  });

  it.each([
    "",
    "https://calendar.app.google/another-event",
    "https://calendar.app.google/bw3oxdnwbjmbtnss6",
    "http://calendar.app.google/BW3oxDnwBJMbtNSS6",
    "https://calendar.app.google.evil.example/BW3oxDnwBJMbtNSS6",
    `${googleCalendarUrl}/`,
    `${googleCalendarUrl}?test=true`,
    `${googleCalendarUrl}#fragment`,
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
