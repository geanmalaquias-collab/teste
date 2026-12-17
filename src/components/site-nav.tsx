"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const LINKS: [string, string][] = [
  ["Resultados", "#resultados"],
  ["Experiência", "#experiencia"],
  ["Projetos", "#projetos"],
  ["Recomendações", "#recomendacoes"],
  ["Formação", "#formacao"],
  ["Stack", "#stack"],
];

// Hidden while the hero (which has its own navbar) is on screen; slides in once it has scrolled away
export function SiteNav({ heroId }: { heroId: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);

    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), {
      rootMargin: "-80px 0px 0px 0px",
    });

    observer.observe(hero);

    return () => observer.disconnect();
  }, [heroId]);

  return (
    <nav
      aria-label="Seções"
      aria-hidden={!shown}
      inert={!shown}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b border-border bg-background/85 backdrop-blur transition-transform duration-300 motion-reduce:transition-none",
        shown ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href={`#${heroId}`} className="flex items-center gap-2.5 font-display font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
            GM
          </span>
          Gean Malaquias
        </a>
        <ul className="hidden gap-1 text-sm text-muted-foreground md:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="rounded-md px-3 py-2 hover:bg-accent hover:text-foreground">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="https://www.linkedin.com/in/geanmalaquias/"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          LinkedIn
        </a>
      </div>
    </nav>
  );
}
