import {
  Binary,
  Blocks,
  Bot,
  GraduationCap,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const interests = [
  {
    title: "Computer Science",
    description: "Algorithms, data structures, and the ideas behind reliable software.",
    icon: Binary,
  },
  {
    title: "Software Engineering",
    description: "Small systems that stay understandable as they grow.",
    icon: Blocks,
  },
  {
    title: "AI / Data",
    description: "Using data carefully to explain, predict, and support decisions.",
    icon: Bot,
  },
  {
    title: "Engineering systems",
    description: "Software that measures or interacts with the physical world.",
    icon: Workflow,
  },
  {
    title: "Education technology",
    description: "Tools that make complicated choices easier to understand.",
    icon: GraduationCap,
  },
];

export function About() {
  return (
    <section id="about" className="border-y border-line/70 bg-surface/35 py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="About"
            title="Curious about the whole path from an idea to a useful system."
            description="I’m most interested in work where logic, data, and thoughtful design meet a real need."
          />

          <div>
            <div className="space-y-5 text-base leading-8 text-muted sm:text-lg">
              <p>
                Right now, I’m learning by building end-to-end projects: defining a
                problem, choosing a manageable first version, writing the software,
                and noticing what breaks when someone else tries it.
              </p>
              <p>
                I enjoy the precise parts of computer science, but I also care about
                whether the result is understandable and genuinely useful. My next
                goal is to study in an environment where I can strengthen the theory,
                contribute to ambitious projects, and learn alongside people who ask
                difficult questions.
              </p>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {interests.map(({ title, description, icon: Icon }, index) => (
                <article
                  key={title}
                  className={`group rounded-xl border border-line bg-background/55 p-4 transition-colors hover:border-accent/30 ${
                    index === interests.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-accent/20 bg-accent/[0.06] text-accent">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
