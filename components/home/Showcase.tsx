"use client";

import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { projects } from "@/lib/data/projects";
import Image from "next/image";

export function Showcase() {
  const projectsScrollerRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);

  function updateActiveProject() {
    const scroller = projectsScrollerRef.current;
    if (!scroller) return;

    const cards = Array.from(
      scroller.querySelectorAll<HTMLElement>("[data-project-card]")
    );
    const scrollPosition = scroller.scrollLeft + 20;
    const nextActiveProject = cards.reduce(
      (closestIndex, card, cardIndex) =>
        Math.abs(card.offsetLeft - scrollPosition) <
        Math.abs(cards[closestIndex].offsetLeft - scrollPosition)
          ? cardIndex
          : closestIndex,
      0
    );
    setActiveProject(nextActiveProject);
  }

  function scrollToProject(projectIndex: number) {
    const scroller = projectsScrollerRef.current;
    const card = scroller?.querySelectorAll<HTMLElement>("[data-project-card]")[
      projectIndex
    ];
    if (!scroller || !card) return;

    scroller.scrollTo({ left: card.offsetLeft - 20, behavior: "smooth" });
    setActiveProject(projectIndex);
  }

  return (
    <section id="work" className="scroll-mt-20 bg-surface py-16 sm:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Selected work"
            description="Recent static websites and web app designs built for speed and clarity."
          />
        </FadeIn>

        {/* Mobile: horizontal snap-scroll. Tablet/Desktop: clean 2x2 grid. */}
        <div
          ref={projectsScrollerRef}
          onScroll={updateActiveProject}
          className="mt-10 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0"
        >
          {projects.map((project, i) => (
            <FadeIn
              key={project.id}
              delay={Math.min(i, 3) * 0.05}
              className="w-[86vw] min-w-[86vw] shrink-0 snap-center sm:w-auto sm:min-w-0 sm:snap-start sm:shrink"
            >
              <article
                data-project-card="true"
                className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/45 hover:shadow-[0_28px_60px_-28px_rgba(0,114,255,0.32)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-dark/5">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 86vw, 50vw"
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
                    <h3 className="mt-2.5 text-[17px] font-semibold leading-snug text-text">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-text-muted">
                      {project.description}
                    </p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-2 sm:hidden" aria-label="Project slides">
          {projects.map((project, projectIndex) => (
            <button
              key={project.id}
              type="button"
              aria-label={`View ${project.title}`}
              aria-current={activeProject === projectIndex ? "true" : undefined}
              onClick={() => scrollToProject(projectIndex)}
              className={`h-2 rounded-full transition-all ${
                activeProject === projectIndex
                  ? "w-6 bg-brand-primary"
                  : "w-2 bg-border"
              }`}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button href="/work" variant="secondary">
            View All Work <ArrowRight size={16} />
          </Button>
        </div>
      </Container>
    </section>
  );
}
