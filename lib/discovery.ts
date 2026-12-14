export type DiscoveryPlacement = "hero" | "closing" | "contact";

export const DISCOVERY_REQUEST_HASH = "#request-call";

const CALENDLY_EVENT_URL = /^https:\/\/calendly\.com\/emremutlujs\/([a-z0-9_-]+)\/?$/i;
const NON_DISCOVERY_EVENT = /(?:^|[-_])(?:demo|example|placeholder|test)(?:[-_]|$)/i;

export function getDiscoveryBookingUrl(value: string | undefined) {
  const url = value?.trim() ?? "";
  const eventSlug = CALENDLY_EVENT_URL.exec(url)?.[1];

  return eventSlug && !NON_DISCOVERY_EVENT.test(eventSlug) ? url : null;
}
