import { ArrowUpRight, Clock3, FileText } from "lucide-react";
import { notes } from "@/content/portfolio";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function Notes() {
  return (
    <section id="notes" className="border-y border-line/70 bg-surface/35 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Technical notes"
          title="Writing down what the code taught me."
          description="Short explanations of the decisions, mistakes, and technical details behind each project. These drafts will become full case studies as the projects mature."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {notes.map((note, index) => (
            <article
              key={note.title}
              className="group flex min-h-72 flex-col rounded-2xl border border-line bg-background/60 p-6 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-accent/30"
            >
              <div className="flex items-center justify-between text-muted">
                <span className="grid size-9 place-items-center rounded-lg border border-line bg-surface">
                  <FileText size={16} aria-hidden="true" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                  Draft {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-semibold leading-7 tracking-[-0.025em] text-foreground">
                {note.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{note.excerpt}</p>

              <div className="mt-7 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <Clock3 size={13} aria-hidden="true" />
                  {note.readingTime}
                </span>
                <span
                  className="flex items-center gap-1.5 text-muted/70"
                  aria-label="This note is still a draft"
                >
                  Draft note
                  <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
