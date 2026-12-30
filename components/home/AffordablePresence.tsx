import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

const baseFeatures = [
  "2 custom-designed pages included",
  "Mobile-first responsive layout",
  "Modern UI & smooth animations",
  "Fast static loading performance",
];

const addons = [
  {
    title: "Extra Page",
    price: "₹299",
    unit: "per page",
    description: "Add additional pages beyond the 2 base pages.",
  },
  {
    title: "Google Search Registration",
    price: "₹299",
    unit: "one-time",
    description: "Submit & index your website on Google Search.",
  },
  {
    title: "Free Subdomain Hosting",
    price: "₹299",
    unit: "setup",
    description: "Deploy and host your website live on a free subdomain.",
  },
  {
    title: "Email Service Setup",
    price: "₹299",
    unit: "setup",
    description: "Configure contact form or business email delivery.",
  },
  {
    title: "Custom Domain",
    price: "At cost",
    unit: "provider charge",
    description: "Connect your own .com / .in domain (provider fees apply).",
  },
];

export function AffordablePresence() {
  return (
    <section id="pricing" className="scroll-mt-20 bg-background py-16 sm:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Transparent, modular pricing"
            description="Start with our 2-page static package and add only what your project needs. Final cost depends on project scope."
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Base Package */}
          <FadeIn className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-brand-primary/40 bg-surface p-6 shadow-[0_24px_70px_-28px_rgba(0,114,255,0.32)] sm:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-primary via-brand-primary-light to-brand-indigo"
              />

              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1 text-[12px] font-semibold text-brand-primary">
                  <Sparkles size={13} />
                  Base Static Package
                </div>

                <div className="mt-5 flex items-baseline gap-2.5">
                  <span className="text-[40px] font-extrabold tracking-tight text-text sm:text-[46px]">
                    ₹1,999
                  </span>
                  <span className="text-[14px] font-medium text-text-muted">
                    starting price
                  </span>
                </div>
                <p className="mt-2 text-[14.5px] leading-relaxed text-text-muted">
                  Built for business portfolios, personal sites, and landing pages.
                </p>

                <ul className="mt-6 space-y-3 border-t border-border pt-6">
                  {baseFeatures.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[14.5px] text-text">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/12">
                        <Check size={12} className="text-brand-primary" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Button href="/contact" variant="accent" size="lg" className="mt-8 w-full">
                Get Started <ArrowRight size={17} />
              </Button>
            </div>
          </FadeIn>

          {/* Clean Unified Add-ons Panel */}
          <FadeIn delay={0.08} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
                  <h3 className="text-[17px] font-semibold text-text">
                    Optional Add-ons &amp; Services
                  </h3>
                  <span className="text-[12.5px] font-medium text-text-muted">
                    Pay per need
                  </span>
                </div>

                <div className="divide-y divide-border">
                  {addons.map((addon) => (
                    <div
                      key={addon.title}
                      className="flex flex-col justify-between gap-1.5 py-4 transition-colors sm:flex-row sm:items-center sm:gap-4"
                    >
                      <div>
                        <p className="text-[15px] font-semibold text-text">
                          {addon.title}
                        </p>
                        <p className="text-[13.5px] text-text-muted">
                          {addon.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-baseline gap-1.5 sm:text-right">
                        <span className="text-[17px] font-bold text-brand-primary">
                          {addon.price}
                        </span>
                        <span className="text-[12px] text-text-muted">
                          {addon.unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-4 rounded-[var(--radius-md)] bg-background px-4 py-3 text-[13px] text-text-muted">
                <span className="font-semibold text-text">Note:</span> Base package includes 2 pages. Final cost depends on your project scope and custom requirements.
              </p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
