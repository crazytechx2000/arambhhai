import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { processSteps } from "@/lib/data/process";

export function Process() {
  return (
    <section id="process" className="scroll-mt-20 bg-surface py-16 sm:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            title="A clear path from idea to launch"
            description="A straightforward 5-step workflow so you always know what happens next."
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <FadeIn key={step.step} delay={i * 0.05} className="h-full">
              <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-border bg-background p-5 transition-colors hover:border-brand-primary/35">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary/12 text-[12px] font-bold text-brand-primary">
                    {step.step}
                  </span>
                  {i !== processSteps.length - 1 && (
                    <span className="hidden h-px flex-1 bg-border lg:ml-3 lg:block" />
                  )}
                </div>
                <h3 className="mt-4 text-[16.5px] font-semibold text-text">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-text-muted">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
