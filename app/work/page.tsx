import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { projects } from "@/lib/data/projects";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore websites and web application designs built by ArambhHai.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Our work"
            description="Selected websites and web application designs crafted for clarity, speed, and mobile-first usability."
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <FadeIn key={project.id} delay={Math.min(i, 3) * 0.05} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/45 hover:shadow-[0_28px_60px_-28px_rgba(0,114,255,0.32)]">
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-dark/5">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-primary/10 via-brand-indigo/10 to-brand-accent/10" />
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-surface/90 px-3 py-1.5 text-[12px] font-semibold text-text shadow-md backdrop-blur-md transition-all hover:bg-brand-primary hover:text-white"
                    >
                      Live <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <Badge tone="brand">{project.category}</Badge>
                    <h2 className="mt-2.5 text-[17px] font-semibold leading-snug text-text">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-text-muted">
                      {project.description}
                    </p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-14">
          <div className="flex flex-col items-center gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-8 text-center sm:p-12">
            <h2 className="text-[22px] font-bold text-text sm:text-[26px]">
              Want a website or web app design built for you?
            </h2>
            <Button href="/contact" variant="accent" size="lg" className="mx-auto">
              Start Your Project <ArrowRight size={18} />
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
