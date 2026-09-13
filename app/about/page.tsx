import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About ArambhHai",
  description:
    "Learn how ArambhHai helps businesses, professionals, creators, and growing brands build a practical online presence.",
  alternates: { canonical: "/about" },
};

const approachPoints = [
  "Clean, modern design",
  "Responsive on all devices",
  "Clear and useful content",
  "Practical functionality",
  "Easy navigation",
  "Testing before launch",
];

const approachSteps = [
  "Understand",
  "Plan",
  "Design",
  "Develop",
  "Test",
  "Launch",
];

const pricing = [
  ["Website", "Starting from ₹799"],
  ["Additional pages", "₹199 per page"],
  ["Deployment services", "Only ₹199"],
  ["Testing preview", "Free temporary testing subdomain"],
  ["Custom domain", "Only the domain provider's charge"],
];

export default function AboutPage() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <Container>
        <div className="mx-auto max-w-4xl">
          {/* Hero intro */}
          <FadeIn>
            <div className="max-w-3xl">
              <Badge tone="brand" className="uppercase tracking-[0.14em]">
                About ArambhHai
              </Badge>
              <h1 className="mt-5 text-[30px] font-bold leading-[1.15] tracking-tight text-text sm:text-[42px] md:text-[48px]">
                A simple, practical start for your digital presence.
              </h1>
              <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-text-muted sm:text-[17px]">
                <p>
                  ArambhHai is a web development and design initiative helping
                  businesses, professionals, creators, and growing brands build
                  a professional online presence.
                </p>
                <p>
                  We believe getting a website should be{" "}
                  <span className="font-semibold text-text">
                    simple, affordable, and stress-free
                  </span>
                  . Your website should represent your work clearly, build
                  trust with visitors, and make it easy for people to connect
                  with you.
                </p>
                <p>
                  Whether you&apos;re starting something new, building your
                  personal brand, or improving your existing website, we create
                  websites that are{" "}
                  <span className="font-semibold text-text">
                    modern, responsive, practical, and built around your needs.
                  </span>
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Our approach */}
          <FadeIn className="mt-14 border-t border-border pt-10 sm:mt-16 sm:pt-12">
            <h2 className="text-[24px] font-bold tracking-tight text-text sm:text-[30px]">
              Our approach
            </h2>
            <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">
              {approachSteps.map((step, index) => (
                <li key={step} className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-primary text-[12px] font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="text-[14px] font-semibold text-text">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[16px] leading-relaxed text-text-muted sm:text-[17px]">
              We first understand what you need and plan the website structure
              around your goals. We then design and develop the website with a
              focus on clarity, usability, and responsive performance.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-text-muted sm:text-[17px]">
              Before the final launch, a{" "}
              <span className="font-semibold text-text">
                free temporary testing preview
              </span>{" "}
              can be provided for a limited period. You can review the website,
              test it across devices, share feedback, and approve the final
              version before it goes live.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {approachPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-[var(--radius-md)] border-border bg-surface p-4 text-[15px] leading-snug text-text"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/10">
                    <Check size={13} className="text-brand-primary" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Affordable digital presence */}
          <FadeIn className="mt-14 border-t border-border pt-10 sm:mt-16 sm:pt-12">
            <div className="flex items-center gap-2">
              
              <h2 className="text-[24px] font-bold tracking-tight text-text sm:text-[30px]">
                Affordable digital presence
              </h2>
            </div>
            <p className="mt-4 text-[16px] leading-relaxed text-text-muted sm:text-[17px]">
              A professional website doesn&apos;t have to come with a
              complicated price tag.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pricing.map(([label, value]) => (
                <div
                  key={label}
                  className="flex h-full flex-col rounded-[var(--radius-md)] border-border bg-surface p-5"
                >
                  <p className="text-[15px] font-semibold text-text">{label}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-text-muted">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Closing CTA */}
          <FadeIn className="mt-14 border-t border-border pt-10 sm:mt-16 sm:pt-12">
            <div className="flex flex-col items-center rounded-[var(--radius-lg)] border-border bg-surface px-6 py-10 text-center sm:px-12 sm:py-12">
              <h2 className="max-w-2xl text-[22px] font-bold leading-tight text-text sm:text-[28px]">
                Ready to build a website that represents you well?
              </h2>
              <Button href="/contact" variant="accent" size="lg" className="mt-6">
                Let&apos;s Get Started <ArrowRight size={18} />
              </Button>
              <p className="mt-4 text-sm text-text-muted">
                Questions? Contact{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-brand-primary hover:underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
