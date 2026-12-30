import { Container } from "@/components/ui/Container";

const points = [
  "Mobile-first responsive design",
  "Static websites & web app UI",
  "Base 2-page package at ₹1,999",
  "Transparent, project-based pricing",
];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-surface py-6">
      <Container>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {points.map((label) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-brand-primary" />
              <span className="text-[13px] font-medium leading-snug text-text-muted sm:text-[14px]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
