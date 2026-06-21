import { timeline } from "@/content/portfolio";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function Timeline() {
  return (
    <section id="timeline" className="border-y border-line/70 bg-surface/35 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Timeline"
          title="What I’m working toward."
          description="A simple record of the work happening now and the direction I want to explore next."
        />

        <ol className="relative mt-14 grid gap-0 lg:grid-cols-3">
          {timeline.map((item, index) => (
            <li
              key={`${item.year}-${item.title}`}
              className="relative border-l border-line pb-10 pl-8 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pt-9"
            >
              <span
                className="absolute -left-[5px] top-0 size-2.5 rounded-full border-2 border-background bg-accent lg:-top-[5px] lg:left-0"
                aria-hidden="true"
              />
              <div className={index < timeline.length - 1 ? "lg:pr-10" : ""}>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {item.year}
                </p>
                <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
