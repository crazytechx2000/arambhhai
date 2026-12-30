import type { Metadata } from "next";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About ArambhHai",
  description:
    "ArambhHai is a web design and development studio crafting static websites, portfolios, landing pages, and web application interfaces.",
  alternates: { canonical: "/about" },
};

const specialties = [
  "Business & Personal Portfolios",
  "High-Converting Landing Pages",
  "Website Redesigning",
  "Web Application UI Designing",
];

const standards = [
  "Mobile-first responsive layout",
  "Clean, fast static performance",
  "Live preview before launch",
  "Direct, jargon-free support",
];

const pricingRows = [
  { label: "Base Static Website (2 Pages)", value: "₹1,999" },
  { label: "Extra Page (beyond 2 pages)", value: "₹299 / page" },
  { label: "Google Search Registration", value: "₹299" },
  { label: "Free Subdomain Hosting Setup", value: "₹299" },
  { label: "Email Service Setup", value: "₹299" },
  { label: "Custom Domain", value: "Provider charges apply" },
];

export default function AboutPage() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <Container className="max-w-4xl">
        {/* Clean Editorial Intro */}
        <FadeIn>
          <Badge tone="brand" className="uppercase tracking-[0.14em]">
            About ArambhHai
          </Badge>
          <h1 className="mt-4 text-[30px] font-bold leading-[1.15] tracking-tight text-text sm:text-[42px]">
            Practical, modern websites built from scratch around your goals.
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-text-muted sm:text-[17px]">
            ArambhHai is a focused web studio specializing in static websites
            and web application UI design. We help businesses, professionals,
            and growing brands launch fast, mobile-first websites with clear
            pricing and zero template clutter.
          </p>
        </FadeIn>

        {/* Clean 2-Column Editorial List (no multiple fragmented cards) */}
        <FadeIn delay={0.05}>
          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-border pt-10 sm:grid-cols-2">
            <div>
              <h2 className="text-[19px] font-bold tracking-tight text-text">
                What we build
              </h2>
              <p className="mt-1.5 text-[14.5px] text-text-muted">
                Tailored to your content, audience, and business goals.
              </p>
              <ul className="mt-5 space-y-3">
                {specialties.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15px] text-text">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/12">
                      <Check size={12} className="text-brand-primary" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[19px] font-bold tracking-tight text-text">
                How we work
              </h2>
              <p className="mt-1.5 text-[14.5px] text-text-muted">
                From planning to launch, you review every step before going live.
              </p>
              <ul className="mt-5 space-y-3">
                {standards.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15px] text-text">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/12">
                      <Check size={12} className="text-brand-primary" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>

        {/* Single Unified Pricing Table */}
        <FadeIn delay={0.1}>
          <div className="mt-12 border-t border-border pt-10">
            <h2 className="text-[22px] font-bold tracking-tight text-text">
              Straightforward pricing
            </h2>
            <p className="mt-1.5 text-[14.5px] text-text-muted">
              Final cost depends on your project scope and custom requirements.
            </p>

            <div className="mt-6 divide-y divide-border overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
              {pricingRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6"
                >
                  <span className="text-[14.5px] font-medium text-text sm:text-[15px]">
                    {row.label}
                  </span>
                  <span className="shrink-0 text-[15px] font-bold text-brand-primary sm:text-[16px]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Clean Bottom Action Bar */}
        <FadeIn delay={0.15}>
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-[18px] font-bold text-text">
                Ready to start your website?
              </h3>
              <p className="mt-1 text-[14.5px] text-text-muted">
                Reach out via form or WhatsApp for a quick project estimate.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button href="/contact" variant="accent" size="md" className="w-full sm:w-auto">
                Start Project <ArrowRight size={16} />
              </Button>
              <Button
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
              >
                <MessageCircle size={16} className="text-[#25D366]" />
                WhatsApp Enquiry
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
