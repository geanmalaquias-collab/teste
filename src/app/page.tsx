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
import { StatsCards } from "@/components/ui/stats-cards";
import { Timeline } from "@/components/ui/timeline";
import { BentoGrid } from "@/components/ui/bento-grid";
import { stats, experienceByYear, companyBadges, projects, credentials, stack } from "@/lib/data";

const projectIcons = [Bot, GraduationCap, LayoutDashboard, Mail, AlertTriangle, Store];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* NAV */}
      <nav className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#inicio" className="flex items-center gap-2.5 font-display font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-blue-600 text-xs font-bold text-primary-foreground">
              GM
            </span>
            Gean Malaquias
          </a>
          <ul className="hidden gap-1 text-sm text-muted-foreground md:flex">
            {[
              ["Início", "#inicio"],
              ["Resultados", "#resultados"],
              ["Experiência", "#experiencia"],
              ["Projetos", "#projetos"],
              ["Formação", "#formacao"],
              ["Stack", "#stack"],
            ].map(([label, href]) => (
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

      {/* HERO */}
      <header id="inicio" className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="mb-3 font-display font-semibold text-foreground/90">Gean Malaquias</p>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-semibold text-background">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              RevOps &amp; Growth
            </span>
            <h1 className="max-w-[17ch] font-display text-4xl font-extrabold leading-[1.1] md:text-5xl">
              Transformo dados comerciais em{" "}
              <em className="not-italic text-primary">decisões</em>, processos e
              automações que geram receita
            </h1>
            <p className="mt-5 max-w-[58ch] text-muted-foreground">
              Estruturo operações comerciais, construo sistemas com IA e conecto
              Marketing, Vendas e Customer Success para dar mais previsibilidade à
              receita.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projetos" className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
                Conhecer os projetos
              </a>
              <a
                href="https://www.linkedin.com/in/geanmalaquias/"
                className="rounded-xl border border-border px-5 py-3 text-sm font-semibold"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-[26px] border border-border shadow-2xl">
            <Image src="/img/avatar.jpg" alt="Gean Malaquias" fill className="object-cover object-top" />
          </div>
        </div>
      </header>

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
        <div className="grid gap-4 sm:grid-cols-2">
          {stack.map((s) => (
            <div key={s.title} className="rounded-xl border border-border bg-card p-5">
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {s.title}
              </p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span key={t} className="rounded-md border border-border bg-white/5 px-2.5 py-1 text-xs text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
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
