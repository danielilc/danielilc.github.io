import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/content/portfolio";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

const contactLinks = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/your-username",
    href: siteConfig.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/your-profile",
    href: siteConfig.linkedin,
    icon: Linkedin,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container>
        <div className="panel-highlight relative rounded-3xl border border-accent/20 bg-surface px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <div className="absolute right-8 top-8 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:block">
            Available for a conversation
          </div>

          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Contact
            </p>
            <h2 className="text-balance mt-5 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
              Interested in my work or want to collaborate? Let’s connect.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              I’m glad to hear from students, researchers, university teams, and
              people working on thoughtful education or engineering problems.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href={`mailto:${siteConfig.email}`} variant="primary">
                Write an email
                <ArrowUpRight size={16} aria-hidden="true" />
              </ButtonLink>
              <span className="flex items-center gap-2 text-sm text-muted">
                <MapPin size={15} className="text-accent" aria-hidden="true" />
                {siteConfig.location}
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-3 border-t border-line pt-7 md:grid-cols-3">
            {contactLinks.map(({ label, value, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noreferrer"}
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-line bg-background/45 p-4 transition-colors hover:border-accent/40 hover:bg-accent/[0.04]"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition-colors group-hover:text-accent">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="mt-0.5 block truncate text-sm text-foreground">
                    {value}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
