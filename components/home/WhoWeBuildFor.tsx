import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

const groups = [
  "Businesses & Agencies",
  "Personal Brands",
  "Professionals & Consultants",
  "Startups & Products",
  "Local Shops & Services",
  "Creators & Freelancers",
];

export function WhoWeBuildFor() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Who we build for"
            description="Tailored static websites and web app designs for individuals and growing teams."
            align="center"
          />
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2.5 sm:gap-3">
            {groups.map((label) => (
              <span
                key={label}
                className="rounded-full border border-border bg-surface px-4 py-2 text-[13.5px] font-medium text-text transition-colors hover:border-brand-primary/40 sm:px-5 sm:py-2.5 sm:text-[14px]"
              >
                {label}
              </span>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
