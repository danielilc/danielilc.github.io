import { Braces, Database, GitBranch, Network } from "lucide-react";
import { skillGroups } from "@/content/portfolio";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const icons = [Braces, Database, GitBranch, Network];

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <SectionHeading
            eyebrow="Skills"
            title="A practical toolkit, still growing."
            description="Technologies I use in current projects and fundamentals I am actively strengthening."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group, index) => {
              const Icon = icons[index];

              return (
                <article
                  key={group.title}
                  className="rounded-2xl border border-line bg-surface/70 p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg border border-accent/20 bg-accent/[0.06] text-accent">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3">
                    {group.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2 text-sm text-muted">
                        <span className="size-1 rounded-full bg-accent" aria-hidden="true" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
