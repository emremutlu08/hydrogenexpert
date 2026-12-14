import { DiscoveryCTA } from "@/components/DiscoveryCTA";
import Link from "next/link";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HydrogenBuildPackages, ScopeReviewInputsSection } from "@/components/HydrogenPackages";
import { JsonLd } from "@/components/JsonLd";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { LiquidCleanupMiniOffer } from "@/components/LiquidCleanupMiniOffer";
import { PageIntroSection } from "@/components/PageIntroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { ScopeReviewBriefTemplates } from "@/components/ScopeReviewBriefTemplates";
import { TrackedCTAButton } from "@/components/TrackedCTAButton";
import { buildMetadata } from "@/lib/seo";
import { OWNER, absoluteUrl } from "@/lib/site";
import { buildBreadcrumbListSchema } from "@/lib/structured-data";

export const metadata = buildMetadata({
  title: "Contact Emre Mutlu | Shopify Hydrogen Scope Review",
  description:
    "Request a 15-minute call or send a project brief to Emre Mutlu for Shopify Hydrogen development, migration, support, or Liquid cleanup.",
  path: "/contact",
});

const contactOptions = [
  {
    title: "Hydrogen scope review",
    body: "Best path when you want a direct recommendation on Starter, Standard, Growth, Custom, Liquid cleanup, or no rebuild.",
    href: "#fit-review-form",
  },
  {
    title: "LinkedIn",
    body: "Message me directly with your storefront and the question you are working through.",
    href: OWNER.linkedIn,
  },
  {
    title: "Upwork",
    body: "Best path when you want the engagement to start through a public freelance profile.",
    href: OWNER.upwork,
  },
  {
    title: "Case studies",
    body: "Useful when you want to compare your storefront pressure to prior Hydrogen work.",
    href: "/case-studies",
  },
] as const;
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
] as const;
const breadcrumbSchema = buildBreadcrumbListSchema(
  breadcrumbs.map((item) => ({
    name: item.label,
    url: absoluteUrl(item.href),
  })),
);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="page-shell">
        <Breadcrumbs items={breadcrumbs} />
        <PageIntroSection
          action={<DiscoveryCTA placement="contact" />}
          eyebrow="Contact"
          title="Talk to Emre about your Shopify storefront."
          description="Share your store URL, the issue you want to solve, and what you need to decide or ship next."
          body="Use a 15-minute call to work out where to start. If you prefer to write, send your project details for a scope review."
        />

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div className="surface-card space-y-6">
          <SectionHeader
            eyebrow="Start here"
            title="Use the channel that fits how you want to start."
            description="The form is best for project context. LinkedIn and Upwork stay available when you want to start the conversation there."
          />
          <div className="grid gap-4">
            {contactOptions.map((option) => {
              const external = option.href.startsWith("http");

              return (
                <Link
                  key={option.href}
                  href={option.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="authority-link-card"
                >
                  <p className="authority-link-card__label">Contact path</p>
                  <h2 className="authority-link-card__title">{option.title}</h2>
                  <p className="authority-link-card__body">{option.body}</p>
                </Link>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-3">
            <TrackedCTAButton
              destination="linkedin"
              label="Message on LinkedIn"
              sourceKind="contact_page"
              className="rounded-full bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#10b981]"
            />
            <TrackedCTAButton
              destination="upwork"
              label="Hire on Upwork"
              sourceKind="contact_page"
              className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-[#171717] transition hover:border-[#10b981] hover:text-[#10b981]"
            />
          </div>
        </div>

        <LeadCaptureForm sourceKind="contact_page" acceptsCallRequests />
      </section>

      <HydrogenBuildPackages
        title="Use the package path to frame the brief."
        description="The form filters by real project requirements: design readiness, product count, feature needs, budget range, timeline, integrations, and migration risk."
        compact
      />
      <ScopeReviewInputsSection />
      <ScopeReviewBriefTemplates />
      <LiquidCleanupMiniOffer />
      </div>
    </>
  );
}
