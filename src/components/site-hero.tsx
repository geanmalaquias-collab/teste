import Elias from "@/components/ui/elias-author-hero";
import type { EliasBook } from "@/components/ui/elias-author-hero";

const LINKEDIN = "https://www.linkedin.com/in/geanmalaquias/";

// The featured projects, shown as the hero's hardcover carousel
const PROJECT_BOOKS: EliasBook[] = [
  {
    label: "Projeto em destaque",
    title: "GoMind",
    coverLines: ["Go", "Mind"],
    topics: ["Agentes de IA", "HubSpot"],
    art: "path",
    colors: { cover: "#e2daf0", type: "#171412", spine: "#b4a6d8" },
    chapter: "Em produção",
    chapterTitle: "Time de SDRs de IA",
    text: "Agentes de IA com persona, público e alçada próprios, que qualificam, classificam fit e intenção e fazem handoff ao vendedor com dados já no HubSpot.",
  },
  {
    label: "Também construí",
    title: "Ramp-up 90 dias",
    coverLines: ["Ramp-", "up 90", "dias"],
    topics: ["Trilhas", "Avaliação com IA"],
    art: "sunrise",
    colors: { cover: "#f8dccb", type: "#171412", spine: "#ff9f80" },
    chapter: "Em produção",
    chapterTitle: "158% da meta no 1º mês",
    text: "Programa de treinamento contínuo com trilhas por pilar, quiz e avaliação com IA. Os novos vendedores alcançaram 158% da meta no primeiro mês.",
  },
  {
    label: "Também construí",
    title: "Cockpit de gestão comercial",
    coverLines: ["Cockpit", "comer-", "cial"],
    topics: ["Metabase", "HubSpot"],
    art: "days",
    colors: { cover: "#d3e6f1", type: "#171412", spine: "#a3c8de" },
    chapter: "No ar",
    chapterTitle: "13 consultas em um painel",
    text: "Painel único reunindo ritmo, faturamento, margem, carteira, 1:1 e gestão de funil, substituindo 13 consultas separadas.",
  },
  {
    label: "Também construí",
    title: "Agente de gestão comercial",
    coverLines: ["Agente", "comer-", "cial"],
    topics: ["IA", "Metabase"],
    art: "lamp",
    colors: { cover: "#d3e3d2", type: "#171412", spine: "#8fb59a" },
    chapter: "No ar",
    chapterTitle: "Resumo diário por e-mail",
    text: "Agente de IA que entrega um resumo diário por e-mail com mídia paga, performance do time, pipeline e forecast.",
  },
];

export function SiteHero() {
  return (
    <Elias
      id="inicio"
      showSplash={false}
      brand={{ name: "Gean", href: "#inicio" }}
      navLinks={{
        left: [
          { label: "Resultados", href: "#resultados" },
          { label: "Experiência", href: "#experiencia" },
        ],
        right: [
          { label: "Projetos", href: "#projetos" },
          { label: "Formação", href: "#formacao" },
        ],
      }}
      navCta={{ label: "LinkedIn", href: LINKEDIN }}
      navStatus={{ label: "Hoje", detail: "Gocase Brasil" }}
      name={{ first: "Gean", last: "Malaquias" }}
      intro={{
        roles: ["RevOps", "Growth", "Dados & IA"],
        headline: ["Transformo dados", "comerciais em", "decisões e receita."],
        description:
          "Estruturo operações comerciais, construo sistemas com IA e conecto Marketing, Vendas e Customer Success.",
      }}
      portrait={{
        src: "/img/avatar-cutout.webp",
        width: 720,
        height: 913,
        alt: "Gean Malaquias, de óculos e camiseta preta, sorrindo com a mão no queixo",
      }}
      books={PROJECT_BOOKS}
      bookCard={{
        href: "#projetos",
        open: "Abrir",
        close: "Fechar e mostrar o próximo projeto",
        folio: "1",
        more: "Ver o projeto",
      }}
      letter={{
        eyebrow: "Resultados na Gocase",
        greeting: "Em 2026,",
        stamp: "Entregue",
        postmark: "Gocase",
        seal: "G",
        sealing: "Resultado registrado",
        messages: [
          "estruturei o Self-Checkout para empresas: 89 vendas e R$ 837 mil faturados em dois meses.",
          "levei os novos vendedores a 158% da meta já no primeiro mês.",
          "reestruturei o CRM inteiro em 4 dias com apoio de um agente de IA.",
          "gerei mais de R$ 70 mil em saving com 18 projetos de IA e automação.",
        ],
        counter: "Resultado",
        date: "2026",
      }}
      socialLinks={[
        { label: "LinkedIn", href: LINKEDIN },
        { label: "E-mail", href: "mailto:gean.malaquias@gmail.com" },
      ]}
      motion={{ cursor: { readLabel: "Abrir" } }}
      labels={{ nav: "Principal", socials: "Contato" }}
      theme={{
        page: "#0a1830",
        accent: "#2fd4e8",
        ink: "#f3f6fb",
        muted: "#93a6c9",
        paper: "#0f2145",
        splash: "#050d1c",
        splashType: "#f3f6fb",
        sheetInk: "#171412",
        sheetMuted: "#6b6866",
        sheetAccent: "#0e7f91",
      }}
      nameScale={{
        first: 302,
        last: 163,
        firstMobile: 27.4,
        lastMobile: 16.1,
        splashFirst: 300,
        splashLast: 142,
        firstInset: 0.012,
        lastInset: 0.044,
      }}
    />
  );
}
