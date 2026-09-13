import {
  BadgeIndianRupee,
  FlaskConical,
  Globe,
  MessageSquare,
  MonitorSmartphone,
  ScanEye,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

const highlights = [
  "Custom-built, never templated",
  "Mobile-first development",
  "Transparent, upfront pricing",
];

const reasons = [
  {
    icon: BadgeIndianRupee,
    title: "Affordable starting prices",
    description: "Clear pricing from ₹799 with only the features you need.",
  },
  {
    icon: FlaskConical,
    title: "Free testing subdomain",
    description: "A temporary preview link to review before anything goes live.",
  },
  {
    icon: ScanEye,
    title: "Live preview before launch",
    description: "Test every page on real devices and approve the final version.",
  },
  {
    icon: MessageSquare,
    title: "Simple, clear communication",
    description: "Straightforward updates with no confusing jargon.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive on every device",
    description: "Looks sharp and works smoothly on mobile, tablet, and desktop.",
  },
  {
    icon: Globe,
    title: "Custom domain support",
    description: "Go live on your own domain with full setup guidance.",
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
              ArambhHai helps businesses, professionals, and growing brands
              build a modern online presence that looks credible, works
              smoothly, and stays easy to use.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-text-muted sm:text-[17px]">
              Every website is built from scratch around your goals, content,
              and audience — never from a fixed template. That means a cleaner
              design, faster performance, and a site that actually fits what you
              do, all within a friendly budget.
            </p>
            <ul className="mt-6 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-text">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Button href="/about" variant="secondary" className="mt-6 w-fit">
              Learn More
            </Button>
          </FadeIn>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <FadeIn key={reason.title} delay={Math.min(i, 4) * 0.04} className="h-full">
                  <div className="flex h-full flex-col gap-3 rounded-[var(--radius-md)] border-border bg-background p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/30 hover:shadow-[0_16px_36px_-20px_rgba(0,114,255,0.35)]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-brand-primary/10">
                      <Icon size={19} className="text-brand-primary" />
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-semibold leading-snug text-text">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-text-muted">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
