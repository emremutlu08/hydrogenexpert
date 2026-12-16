"use client";

import { usePathname } from "next/navigation";

import { trackDiscoveryClick } from "@/lib/analytics";
import { DISCOVERY_REQUEST_HASH, getDiscoveryBookingUrl, type DiscoveryPlacement } from "@/lib/discovery";

const bookingUrl = getDiscoveryBookingUrl(process.env.NEXT_PUBLIC_DISCOVERY_BOOKING_URL);

interface DiscoveryCTAProps {
  placement: DiscoveryPlacement;
  tone?: "light" | "dark";
}

export function DiscoveryCTA({ placement, tone = "light" }: DiscoveryCTAProps) {
  const pathname = usePathname() || "/";
  const method = bookingUrl ? "booking" : "request";
  const requestHref = placement === "contact" ? DISCOVERY_REQUEST_HASH : `/contact${DISCOVERY_REQUEST_HASH}`;
  const colors = tone === "dark"
    ? "bg-[#8df1cb] text-[#171717] hover:bg-white focus-visible:outline-[#8df1cb]"
    : "bg-[#171717] text-white hover:bg-[#065f46] focus-visible:outline-[#171717]";

  return (
    <a
      href={bookingUrl ?? requestHref}
      rel={bookingUrl ? "noreferrer" : undefined}
      onClick={() => trackDiscoveryClick(pathname, placement, method)}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-center text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${colors}`}
    >
      {bookingUrl ? "Book a 15-minute call" : "Request a 15-minute call"}
    </a>
  );
}
