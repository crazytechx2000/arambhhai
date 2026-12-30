import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { services } from "@/lib/data/services";

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-background py-16 sm:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            title="What we design & build"
            description="Focused on fast, modern static websites and clean web application interfaces — tailored around your goals."
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <FadeIn key={service.id} delay={Math.min(i, 5) * 0.05}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/45 hover:shadow-[0_24px_48px_-24px_rgba(0,114,255,0.3)]">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand-primary via-brand-primary-light to-brand-indigo opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-brand-primary/10 ring-1 ring-brand-primary/15 transition-all duration-300 group-hover:bg-brand-primary group-hover:text-white">
                      <Icon size={20} className="text-brand-primary transition-colors group-hover:text-white" />
                    </div>
                    <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-text-muted">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[18px] font-semibold tracking-tight text-text">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-text-muted">
                    {service.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
