import { Github, Linkedin, Mail } from "lucide-react";
import { navigation, siteConfig } from "@/content/portfolio";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">{siteConfig.name}</p>
          <p className="mt-1 text-xs text-muted">
            Student software engineer · {siteConfig.location}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
          {navigation.slice(0, 4).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className="grid size-9 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
            aria-label="Email"
          >
            <Mail size={15} aria-hidden="true" />
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="grid size-9 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
            aria-label="GitHub"
          >
            <Github size={15} aria-hidden="true" />
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noreferrer"
            className="grid size-9 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
            aria-label="LinkedIn"
          >
            <Linkedin size={15} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
