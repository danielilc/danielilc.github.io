"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, siteConfig } from "@/content/portfolio";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-background/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-foreground"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid size-8 place-items-center rounded-md border border-accent/30 bg-accent/[0.08] font-mono text-[11px] text-accent transition-colors group-hover:border-accent/60">
            {siteConfig.initials}
          </span>
          <span>{siteConfig.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-md border border-line bg-white/[0.025] px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-accent/[0.07]"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-md border border-line text-muted transition-colors hover:text-foreground md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </Container>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-line bg-background px-5 py-4 md:hidden"
        >
          <div className="mx-auto grid max-w-6xl gap-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-sm text-muted transition-colors hover:bg-white/[0.035] hover:text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-1 rounded-md bg-accent px-3 py-3 text-sm font-semibold text-[#061017]"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
