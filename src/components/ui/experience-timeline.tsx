"use client";

import { Building2, Calendar, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  current?: boolean;
  description: string;
  tags: string[];
  highlights?: string[];
  /** Team photos from the role, shown as a grid in the card */
  photos?: { src: string; alt: string }[];
}

export default function ExperienceTimeline({
  items,
}: {
  items: ExperienceItem[];
}) {
  return (
    <div className="mx-auto w-full px-0 py-4">
      <div className="relative ml-3">
        {/* Timeline line */}
        <div className="absolute top-4 bottom-0 left-0 border-l-2 border-border" />

        {items.map(
          (
            { company, description, period, tags, title, current, highlights },
            index
          ) => (
            <div className="relative pb-12 pl-8 last:pb-0" key={index}>
              {/* Timeline dot */}
              <div
                className={`absolute top-3 left-px h-3 w-3 -translate-x-1/2 rounded-full border-2 ring-8 ring-background ${
                  current ? "border-primary bg-primary" : "border-primary bg-background"
                }`}
              />

              {/* Content */}
              <div className="space-y-3 rounded-2xl border border-border bg-card/60 p-5">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent">
                      <Building2 className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <span className="font-medium text-base">{company}</span>
                  </div>
                  {current && (
                    <Badge className="rounded-full bg-emerald-500/15 text-emerald-400 border-transparent">
                      Atual
                    </Badge>
                  )}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl tracking-[-0.01em]">
                    {title}
                  </h3>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{period}</span>
                  </div>
                </div>
                <p className="text-pretty text-muted-foreground text-sm sm:text-base">
                  {description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tech) => (
                    <Badge className="rounded-full" key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {highlights && highlights.length > 0 && (
                  <details className="group pt-1">
                    <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-primary">
                      Ver detalhes completos
                      <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="mt-3 space-y-2.5 border-t border-border pt-3 text-sm text-muted-foreground [&>li]:marker:text-primary [&>li]:pl-1 list-disc list-inside">
                      {highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
