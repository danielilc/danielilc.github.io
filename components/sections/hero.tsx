import { ArrowDown, ArrowRight, Github, Mail } from "lucide-react";
import { siteConfig } from "@/content/portfolio";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

const focusItems = [
  { key: "currentProject", value: '"Admissions planner MVP"' },
  { key: "basedIn", value: '"Lithuania"' },
  { key: "learningBy", value: '["building", "testing", "writing"]' },
  { key: "principle", value: '"Useful first. Clear always."' },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-20 sm:pb-28 sm:pt-28 lg:pb-36 lg:pt-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)] lg:gap-16">
          <div>
            <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1.5 text-xs font-medium text-[#bcefff] sm:text-sm">
              <span className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-30" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              <span>Open to research, internships, and university opportunities</span>
            </div>

            <h1 className="text-balance max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[4.35rem]">
              Building practical software for
              <span className="text-accent"> education, data, and engineering.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              I’m a Lithuanian student focused on computer science, software
              engineering, and building tools that solve real problems.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#projects" variant="primary">
                View Projects
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={siteConfig.github} target="_blank">
                <Github size={16} aria-hidden="true" />
                GitHub
              </ButtonLink>
              <ButtonLink href="#contact" variant="quiet">
                <Mail size={16} aria-hidden="true" />
                Contact
              </ButtonLink>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:text-xs">
              <span>{siteConfig.location}</span>
              <span className="size-1 rounded-full bg-accent/70" aria-hidden="true" />
              <span>CS / Software Engineering</span>
              <span className="size-1 rounded-full bg-accent/70" aria-hidden="true" />
              <span>Learning in public</span>
            </div>
          </div>

          <aside
            aria-label="Current engineering focus"
            className="panel-highlight rounded-2xl border border-line bg-surface/90 shadow-2xl shadow-black/20"
          >
            <div className="flex h-12 items-center justify-between border-b border-line px-4">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#ff6b6b]/70" />
                <span className="size-2.5 rounded-full bg-[#ffd166]/70" />
                <span className="size-2.5 rounded-full bg-[#7bd88f]/70" />
              </div>
              <span className="font-mono text-[11px] text-muted">focus.ts</span>
            </div>
            <div className="p-5 font-mono text-[12px] leading-7 sm:p-6 sm:text-[13px]">
              <p className="text-[#728296]">const student = {'{'}</p>
              {focusItems.map((item) => (
                <p key={item.key} className="pl-4">
                  <span className="text-[#92b8cc]">{item.key}</span>
                  <span className="text-[#728296]">: </span>
                  <span className="text-[#b8e8c7]">{item.value}</span>
                  <span className="text-[#728296]">,</span>
                </p>
              ))}
              <p className="text-[#728296]">{'}'};</p>
            </div>
            <div className="flex items-center justify-between border-t border-line px-5 py-4 text-xs text-muted sm:px-6">
              <span>Now: turning ideas into working versions</span>
              <span className="font-mono text-accent">01</span>
            </div>
          </aside>
        </div>

        <a
          href="#about"
          className="mt-16 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground sm:mt-20"
        >
          Continue
          <ArrowDown size={14} aria-hidden="true" />
        </a>
      </Container>
    </section>
  );
}
