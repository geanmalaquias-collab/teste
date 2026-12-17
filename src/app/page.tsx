import Image from "next/image";
import {
  Bot,
  GraduationCap,
  LayoutDashboard,
  Mail,
  AlertTriangle,
  Store,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SiteHero } from "@/components/site-hero";
import { SiteNav } from "@/components/site-nav";
import { StackMarquee } from "@/components/stack-marquee";
import { Recommendations } from "@/components/recommendations";
import { StatsCards } from "@/components/ui/stats-cards";
import { Timeline } from "@/components/ui/timeline";
import { BentoGrid } from "@/components/ui/bento-grid";
import { stats, experienceByYear, companyBadges, projects, credentials } from "@/lib/data";

const projectIcons = [Bot, GraduationCap, LayoutDashboard, Mail, AlertTriangle, Store];

export default function Home() {
  return (
    <div className="min-h-screen">
      <SiteNav heroId="inicio" />
      <SiteHero />

      {/* RESULTADOS */}
      <section id="resultados" className="mx-auto max-w-5xl px-6 py-14">
        <div className="mb-8 max-w-[62ch]">
          <p className="mb-2 text-sm font-semibold text-primary">Resultados</p>
          <h2 className="font-display text-2xl font-semibold">Impacto em números</h2>
        </div>
        <StatsCards data={stats} />
      </section>

      {/* EXPERIÊNCIA */}
      <section id="experiencia" className="mx-auto max-w-5xl px-6 py-14">
        <div className="mb-8 max-w-[62ch]">
          <p className="mb-2 text-sm font-semibold text-primary">Trajetória</p>
          <h2 className="font-display text-2xl font-semibold">Experiência profissional</h2>
          <p className="mt-2 text-muted-foreground">
            Nove cargos em operações comerciais e CRM, do setor público ao RevOps
            e Growth na Gocase.
          </p>
        </div>
      </section>
      <Timeline
        data={experienceByYear.map(({ year, items }) => ({
          title: year,
          content: (
            <div className="space-y-6 max-w-3xl">
              {items.map((item) => {
                const badge = companyBadges[item.company];
                return (
                  <div
                    key={item.title + item.company}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <div className="flex items-start gap-3">
                      {badge && (
                        <div
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-background"
                          style={{ backgroundColor: badge.color }}
                        >
                          {badge.initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-display font-semibold text-foreground">
                          {item.title}
                          {item.current && (
                            <span className="ml-2 rounded-full bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary">
                              Atual
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {item.company} · {item.period}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
                    {item.photos && (
                      <div className="mt-4 grid grid-cols-2 gap-3">
                        {item.photos.map((photo, p) => (
                          <div
                            key={photo.src}
                            className={cn(
                              "relative h-36 overflow-hidden rounded-lg border border-border md:h-48",
                              item.photos!.length % 2 === 1 && p === 0 && "col-span-2 md:h-56"
                            )}
                          >
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes={
                                item.photos!.length % 2 === 1 && p === 0
                                  ? "(min-width: 1024px) 560px, 90vw"
                                  : "(min-width: 1024px) 280px, 45vw"
                              }
                              quality={90}
                              className="object-cover object-[center_35%]"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                    {item.highlights && (
                      <ul className="mt-3 space-y-1.5">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex gap-2 text-sm text-muted-foreground">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.tags && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-white/5 px-2 py-1 text-xs text-muted-foreground"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ),
        }))}
      />

      {/* PROJETOS */}
      <section id="projetos" className="mx-auto max-w-5xl px-6 py-14">
        <div className="mb-8 max-w-[62ch]">
          <p className="mb-2 text-sm font-semibold text-primary">Cases</p>
          <h2 className="font-display text-2xl font-semibold">Projetos em destaque</h2>
          <p className="mt-2 text-muted-foreground">
            Seis sistemas e automações com IA que venho construindo na operação
            comercial.
          </p>
        </div>
        <BentoGrid
          items={projects.map((p, i) => {
            const Icon = projectIcons[i] ?? Bot;
            return { ...p, icon: <Icon className="h-4 w-4" /> };
          })}
        />
        <p className="mt-6 text-sm text-muted-foreground">
          Também construí outros 18 apps e automações. Veja o histórico completo no{" "}
          <a className="text-primary" href="https://www.linkedin.com/in/geanmalaquias/">
            LinkedIn
          </a>
          .
        </p>
      </section>

      {/* RECOMENDAÇÕES */}
      <section id="recomendacoes" className="mx-auto max-w-6xl px-6">
        <Recommendations />
      </section>

      {/* FORMAÇÃO */}
      <section id="formacao" className="mx-auto max-w-5xl px-6 py-14">
        <div className="mb-8 max-w-[62ch]">
          <p className="mb-2 text-sm font-semibold text-primary">Credenciais</p>
          <h2 className="font-display text-2xl font-semibold">Formação e certificações</h2>
        </div>
        {[
          ["Pós-graduação", credentials.posGraduacao],
          ["Graduação", credentials.graduacao],
          ["Certificações ativas", credentials.certificacoes],
        ].map(([label, items]) => (
          <div key={label as string} className="mb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-primary">
              {label as string}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(items as { title: string; meta: string; image?: string }[]).map((c) => (
                <div key={c.title} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                  {c.image ? (
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border">
                      <Image src={c.image} alt={c.title} fill className="object-cover" />
                    </div>
                  ) : (
                    <GraduationCap className="h-5 w-5 shrink-0 text-primary" />
                  )}
                  <div>
                    <p className="text-sm font-semibold leading-snug">{c.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{c.meta}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* STACK */}
      <section id="stack" className="mx-auto max-w-5xl px-6 py-14">
        <div className="mb-8 max-w-[62ch]">
          <p className="mb-2 text-sm font-semibold text-primary">Ferramentas</p>
          <h2 className="font-display text-2xl font-semibold">Stack</h2>
        </div>
        <StackMarquee />
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-6 px-6 py-12">
          <div>
            <p className="font-display font-semibold">Gean Malaquias</p>
            <p className="mt-1 max-w-[42ch] text-sm text-muted-foreground">
              RevOps &amp; Growth Sênior focado em dados, automação e IA aplicados
              à operação comercial.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href="mailto:gean.malaquias@gmail.com"
              className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium"
            >
              <Mail className="h-4 w-4" /> gean.malaquias@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/geanmalaquias/"
              className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium"
            >
              <ExternalLink className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
