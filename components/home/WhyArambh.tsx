import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

const highlights = [
  "Custom-built static websites, never rigid templates",
  "Mobile-first layout that adapts to every screen",
  "Transparent pricing starting from ₹1,999",
];

const reasons = [
  {
    title: "Starting from ₹1,999",
    description:
      "Base static website package includes 2 pages with clean, modern design and clear add-on pricing.",
  },
  {
    title: "Live preview before launch",
    description:
      "Review and test every page on your phone and desktop before your site goes live.",
  },
  {
    title: "Fast static performance",
    description:
      "Lightweight code built for quick loading, smooth scrolling, and a clean user experience.",
  },
  {
    title: "Direct, simple communication",
    description:
      "Clear updates at every step — from initial layout to final launch — with no confusing jargon.",
  },
];

export function WhyArambh() {
  return (
    <section id="about" className="scroll-mt-20 bg-surface py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <FadeIn>
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-text sm:text-[32px] md:text-[38px]">
              Why ArambhHai
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-text-muted sm:text-[17px]">
              We build modern static websites and web application interfaces for
              businesses, professionals, and growing brands — designed from
              scratch around your content and budget.
            </p>
            <ul className="mt-6 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-text">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Button href="/about" variant="secondary" className="mt-7 w-fit">
              Learn More
            </Button>
          </FadeIn>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <FadeIn key={reason.title} delay={Math.min(i, 3) * 0.05} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-[var(--radius-lg)] border border-border bg-background p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-[0_16px_36px_-22px_rgba(0,114,255,0.3)] sm:p-6">
                  <div>
                    <span className="text-[12px] font-semibold text-brand-primary">
                      0{i + 1}
                    </span>
                    <h3 className="mt-2 text-[16px] font-semibold leading-snug text-text">
                      {reason.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-text-muted">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
