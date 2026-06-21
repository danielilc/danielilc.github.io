import { ArrowUpRight, ExternalLink, Github, NotebookText } from "lucide-react";
import { projects, type ProjectLink } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const linkIcons = {
  "Live Demo": ExternalLink,
  GitHub: Github,
  "Case Study": NotebookText,
};

function ProjectAction({ link }: { link: ProjectLink }) {
  const Icon = linkIcons[link.label as keyof typeof linkIcons] ?? ArrowUpRight;
  const className =
    "inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 py-2 text-xs font-semibold transition-colors";

  if (!link.href) {
    return (
      <span
        className={cn(className, "cursor-not-allowed text-muted/60")}
        aria-label={`${link.label} link will be added when available`}
        title="Add this link in content/portfolio.ts"
      >
        <Icon size={14} aria-hidden="true" />
        {link.label}
        <span className="font-mono text-[9px] uppercase tracking-wider">soon</span>
      </span>
    );
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        className,
        "text-foreground hover:border-accent/50 hover:bg-accent/[0.06]",
      )}
    >
      <Icon size={14} aria-hidden="true" />
      {link.label}
    </a>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Featured projects"
            title="Projects built around a question worth answering."
            description="Each one is a practical way to learn a deeper technical idea, with scope kept small enough to finish and improve."
          />
          <p className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            03 selected builds
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={cn(
                "panel-highlight group flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-6 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-accent/30 sm:p-8",
                index === 0 && "lg:col-span-2 lg:grid lg:grid-cols-[1.25fr_0.75fr] lg:gap-12",
              )}
            >
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-accent">{project.number}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Selected project
                  </span>
                </div>

                <h3 className="mt-10 text-balance text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-foreground/85">
                  {project.description}
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">{project.detail}</p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-line bg-background/45 px-2.5 py-1.5 font-mono text-[10px] text-[#acc0d2]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <ProjectAction key={link.label} link={link} />
                  ))}
                </div>
              </div>

              {project.metrics ? (
                <div className="mt-8 border-t border-line pt-7 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Current snapshot
                  </p>
                  <dl className="mt-5 grid gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-line bg-background/45 p-4"
                      >
                        <dt className="text-xs text-muted">{metric.label}</dt>
                        <dd className="mt-1 text-sm font-semibold text-foreground">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 text-xs leading-5 text-muted">
                    Early-stage numbers are shown as they are. This section will be
                    updated after the MVP is tested with real students.
                  </p>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
