import type { ExperienceItem } from "@/components/ui/experience-timeline";
import type { StatItem } from "@/components/ui/stats-cards";
import type { BentoItem } from "@/components/ui/bento-grid";

export const stats: StatItem[] = [
  { name: "Vendas Self-Checkout", value: "89", change: "2 meses", changeType: "positive" },
  { name: "Faturamento gerado", value: "R$837k", change: "+ pico R$229k/sem", changeType: "positive" },
  { name: "Meta batida (ramp-up)", value: "158%", change: "1º mês", changeType: "positive" },
  { name: "Saving com IA", value: "R$70k", change: "18 projetos", changeType: "positive" },
];

export const experience: ExperienceItem[] = [
  {
    title: "Analista Sênior de Inteligência Comercial e Growth",
    company: "Gocase Brasil",
    period: "desde janeiro de 2026 · São Paulo, Brasil",
    current: true,
    description:
      "Estruturação e evolução de processos, dados e estratégias que conectam Marketing, Vendas e Customer Success à geração e previsibilidade de receita.",
    photos: [
      { src: "/img/team/gocase-time.webp", alt: "Time da Gocase reunido no escritório" },
      { src: "/img/team/gocase-estande-1.webp", alt: "Equipe da Gocase no estande da marca em uma feira" },
      { src: "/img/team/gocase-estande-2.webp", alt: "Equipe da Gocase de camiseta azul em frente ao estande laranja" },
    ],
    tags: ["RevOps", "Growth", "HubSpot", "IA"],
    highlights: [
      "Estruturei e geri indicadores de pipeline, forecast, performance e receita, traduzindo os dados em direcionamentos para a tomada de decisão da liderança.",
      "Desenvolvi estratégias de Growth e Go-to-Market, conectando geração de demanda, aquisição, outbound, inbound, Key Accounts e a evolução da jornada comercial.",
      "Estruturei e unifiquei o processo de Self-Checkout para empresas, gerando 89 vendas e R$ 837 mil faturados em dois meses, com pico de R$ 229 mil em uma única semana.",
      "Estruturei e evoluí processos comerciais e o ecossistema de CRM, garantindo qualidade dos dados, visibilidade da operação e maior previsibilidade do pipeline.",
      "Desenvolvi automações, integrações e soluções com Inteligência Artificial para otimizar processos — incluindo a reestruturação completa do CRM em 4 dias com apoio de um agente de IA e mais de R$ 70 mil em saving gerado por 18 projetos de IA e automação.",
      "Desenvolvi e geri programas de Sales Enablement, incluindo ramp-up de novos profissionais e treinamentos contínuos — o programa elevou os novos vendedores a 158% da meta já no primeiro mês.",
      "Conduzi análises e projetos de melhoria contínua, identificando gargalos, riscos e oportunidades na operação comercial e traduzindo os dados em ações práticas.",
      "Fui o ponto de contato entre áreas e parceiros, alinhando Marketing, Vendas, Customer Success e demais stakeholders nas prioridades, metas e resultados comerciais.",
    ],
  },
  {
    title: "Consultor RevOps",
    company: "HUB&OPS",
    period: "jan/2024 – dez/2025 · 2 anos",
    description:
      "Consultoria para clientes de diferentes segmentos: organizações do setor social, clínicas médicas e odontológicas e empresas de arquitetura, apoiando a estruturação e maturação das operações comerciais.",
    tags: ["Consultoria", "CRM", "Playbooks"],
    highlights: [
      "Estruturei e governei CRMs, permitindo que os clientes tivessem maior visibilidade do funil, histórico de relacionamento centralizado e mais controle sobre o ciclo de vendas e pós-venda.",
      "Reestruturei pipelines de vendas e Customer Success, além de regras de comunicação e handoffs entre áreas, reduzindo ruídos operacionais e aumentando a fluidez das oportunidades ao longo do funil.",
      "Desenvolvi e apliquei treinamentos, playbooks e materiais de apoio, com maior padronização das abordagens comerciais e consistência na execução.",
      "Mapeei e redesenhei processos internos, eliminando gargalos e retrabalho, o que resultou em operações mais eficientes e times menos dependentes de controles manuais.",
      "Implementei ferramentas de sales engagement, facilitando o acompanhamento de leads e clientes e aumentando a frequência e a qualidade dos contatos comerciais.",
    ],
  },
  {
    title: "Consultor de vendas",
    company: "HUB&OPS",
    period: "mai/2023 – jan/2024 · 9 meses",
    description:
      "Fluxos de qualificação, automações e padronização de base no CRM para operações B2B.",
    tags: ["CRM", "Automação"],
    highlights: [
      "Criei fluxos e automações para qualificação, follow-ups e avanço de oportunidades, reduzindo tarefas operacionais repetitivas e melhorando a experiência do lead e do cliente durante o processo de compra.",
      "Organizei e padronizei bases de dados no CRM, garantindo informações mais confiáveis, rastreáveis e prontas para análise.",
      "Desenvolvi estratégias de vendas e abordagem corporativa B2B alinhadas aos objetivos de cada cliente, contribuindo para operações mais previsíveis e decisões menos dependentes de intuição.",
    ],
  },
  {
    title: "Revenue Operations Sr",
    company: "Academia Lendár[IA]",
    period: "abr/2025 – out/2025 · 7 meses",
    description:
      "Dashboards, governança de dados e workflows de lead scoring em HubSpot.",
    tags: ["HubSpot", "Lead Scoring", "Dashboards"],
    highlights: [
      "Desenvolvi dashboards e painéis de controle para acompanhamento de métricas como win-rate, SLA, OTE, tempo médio por etapa, desempenho individual e oportunidades geradas.",
      "Padronizei e governei a base de dados por meio de automações de limpeza e formatação de telefone e e-mail, eliminação de registros duplicados e consolidação de campos redundantes.",
      "Estruturei e otimizei workflows de qualificação e pontuação de leads (lead scoring), segmentação de base e geração de listas inteligentes, priorizando leads com maior aderência ao ICP.",
      "Liderei treinamentos e onboardings para o uso padronizado do HubSpot, centralizando documentações, guias e boas práticas na Central HubSpot (Notion).",
    ],
  },
  {
    title: "Sales Operations e Revenue Operations",
    company: "Rocketseat",
    period: "mar/2024 – abr/2025 · 1 ano e 2 meses",
    description:
      "Administração do CRM HubSpot integrando vendas, marketing, pós-venda, financeiro e RH, com estratégias de expansão e retenção.",
    photos: [
      { src: "/img/team/rocketseat-time.webp", alt: "Equipe da Rocketseat reunida" },
    ],
    tags: ["HubSpot", "BPMN", "Retenção"],
    highlights: [
      "Estruturei e administrei o CRM HubSpot, integrando vendas, marketing, pós-venda, financeiro e RH, trazendo mais visibilidade do ciclo do cliente e reduzindo retrabalho entre áreas.",
      "Desenvolvi e executei estratégias de vendas e marketing B2B para geração e qualificação de leads, direcionando esforços para oportunidades mais aderentes ao ICP.",
      "Criei playbooks de vendas, campanhas comerciais e cadências, padronizando a execução comercial.",
      "Estruturei análises de performance e dashboards, acompanhando métricas como conversão, origem de tráfego, SLA e desempenho por etapa.",
      "Planejei e executei campanhas de marketing digital com rastreamento via UTM, facilitando a leitura de resultados e os ajustes para melhorar a conversão.",
      "Organizei processos de pós-venda, renovação e retenção, trazendo mais previsibilidade para a receita recorrente.",
      "Modelei processos e fluxos de trabalho em BPMN, incluindo a esteira de pós-venda, melhorando a experiência do cliente e a eficiência operacional.",
      "Conduzi reuniões estratégicas com vendas e marketing, garantindo alinhamento de metas, prioridades e execução.",
      "Defini ICP, buyer personas e público-alvo, concentrando esforços em contas com maior potencial de retenção e expansão.",
      "Estruturei estratégias de expansão (upsell e cross-sell) e um modelo de health score, permitindo atuação preventiva sobre riscos de churn.",
    ],
  },
  {
    title: "Sales Operations",
    company: "Minha Biblioteca",
    period: "dez/2022 – mar/2024 · 1 ano e 4 meses · São Paulo, Brasil",
    description:
      "Gestão de CRM, dashboards em Excel/Power BI e análises de market share para apoiar decisão estratégica.",
    photos: [
      { src: "/img/team/minha-biblioteca-time.webp", alt: "Equipe da Minha Biblioteca reunida" },
      { src: "/img/team/minha-biblioteca-confra.webp", alt: "Confraternização da Minha Biblioteca em Atibaia, 2023" },
    ],
    tags: ["Power BI", "Excel", "CRM"],
    highlights: [
      "Gerenciei e atualizei o CRM, implementando automações e pipelines de vendas para otimizar o processo comercial e garantir uma gestão eficaz de leads.",
      "Desenvolvi materiais de apoio e treinamento para a equipe de vendas, garantindo as ferramentas necessárias para o sucesso.",
      "Criei dashboards e painéis em Excel e Power BI para monitorar performance e apoiar decisões estratégicas.",
      "Analisei market share e relatórios de engajamento e conversão de leads para otimizar as estratégias de marketing e vendas.",
      "Reportei as metas alcançadas e acompanhei diariamente os contratos em andamento, garantindo o cumprimento dos objetivos.",
      "Analisei oportunidades de Growth, identificando e explorando upselling para aumentar a receita.",
      "Dei suporte aos processos de Customer Success (CS) e mapeei processos para melhorar a jornada do cliente.",
    ],
  },
  {
    title: "Assistente comercial",
    company: "Minha Biblioteca",
    period: "out/2022 – dez/2022 · 3 meses",
    description: "Suporte à operação comercial no início da trajetória em Sales Ops.",
    tags: ["Comercial"],
  },
  {
    title: "Trainee Sales Operations",
    company: "Black Box",
    period: "jan/2021 – out/2022 · 1 ano e 10 meses · Barueri, São Paulo, Brasil",
    description:
      "Dashboards, Salesforce e análise de dados de vendas para otimizar estratégias comerciais.",
    photos: [
      { src: "/img/team/blackbox-novembro-azul.webp", alt: "Equipe da Black Box na ação Novembro Azul" },
    ],
    tags: ["Salesforce", "Dashboards"],
    highlights: [
      "Analisei o perfil e comportamento dos novos clientes para otimizar estratégias de vendas e marketing.",
      "Elaborei e enviei relatórios sobre dados contratuais, garantindo o acompanhamento adequado dos processos.",
      "Desenvolvi dashboards para monitorar indicadores de vendas e a performance da equipe.",
      "Implementei e gerenciei o Salesforce, ajustando-o às necessidades de vendas e à integração com outras áreas.",
      "Conduzi treinamentos contínuos com a equipe de vendas para alinhar estratégias e maximizar a performance.",
      "Processei e analisei dados de vendas e financeiros, gerando insights para otimizar resultados.",
      "Acompanhei as metas de vendas, controlei o desempenho e elaborei relatórios de resultados.",
      "Gerenciei projetos na plataforma Protheus/TOTVS, assegurando processos eficientes e bem monitorados.",
    ],
  },
  {
    title: "Assistente administrativo",
    company: "Tribunal de Justiça de São Paulo",
    period: "jan/2019 – dez/2019 · 1 ano · São Paulo, Brasil",
    description: "Rotinas administrativas no setor público.",
    tags: ["Administrativo"],
  },
];

export const projects: BentoItem[] = [
  {
    title: "GoMind — time de SDRs de IA",
    meta: "",
    description:
      "Agentes de IA com persona, público e alçada próprios, que qualificam, classificam fit e intenção e fazem handoff ao vendedor com dados já no HubSpot.",
    status: "Em produção",
    tags: ["Agentes de IA", "Instagram", "LinkedIn", "HubSpot"],
    colSpan: 2,
    hasPersistentHover: true,
    images: [
      "/img/gomind-prospeccao.jpg",
      "/img/gomind-atendimento.jpg",
      "/img/gomind-dados.jpg",
    ],
  },
  {
    title: "Ramp-up 90 dias",
    meta: "",
    description:
      "Programa de treinamento contínuo com trilhas por pilar, quiz e avaliação com IA — vendedores alcançaram 158% da meta no 1º mês.",
    status: "Em produção",
    tags: ["Ramp-up", "Trilhas", "Avaliação com IA"],
    colSpan: 2,
    images: [
      "/img/rampup-onboarding.jpg",
      "/img/rampup-trilhas.jpg",
      "/img/rampup-jornada.jpg",
    ],
  },
  {
    title: "Cockpit de gestão comercial",
    description:
      "Painel único reunindo ritmo, faturamento, margem, carteira, 1:1 e gestão de funil — substituindo 13 consultas separadas.",
    status: "Live",
    tags: ["Metabase", "HubSpot", "BI"],
  },
  {
    title: "Agente de gestão comercial",
    description:
      "Agente de IA que entrega um resumo diário por e-mail com mídia paga, performance do time, pipeline e forecast.",
    status: "Live",
    tags: ["HubSpot", "Metabase", "IA"],
  },
  {
    title: "Alerta de oportunidades atrasadas",
    description:
      "Mensagem diária e automática para cada vendedor com as oportunidades ativas e vencidas sob sua carteira.",
    status: "Live",
    tags: ["HubSpot", "Google Chat", "n8n"],
  },
  {
    title: "Plataforma de revenda B2B",
    description:
      "Catálogo, carrinho, pedidos e chat para lojistas revendedores, com estoque sincronizado via Metabase.",
    status: "Live",
    tags: ["Apps", "Metabase", "Admin"],
  },
];

export const credentials = {
  posGraduacao: [
    { title: "MBA em Tecnologia para Negócios: AI, Data Science e Big Data", meta: "PUC-RS · concluído em jul/2026" },
    { title: "MBA em Inteligência de Mercado", meta: "Anhanguera Educacional · 360h · jul/2025", image: "/img/cert-mba-inteligencia-mercado.jpg" },
    { title: "MBA em Gestão Estratégica de Negócios", meta: "Anhanguera Educacional · 360h · jan/2025", image: "/img/cert-mba-gestao-estrategica.jpg" },
  ],
  graduacao: [
    { title: "Tecnólogo em Gestão Comercial", meta: "Universidade São Judas Tadeu · diploma · jun/2024", image: "/img/diploma-gestao-comercial.jpg" },
    { title: "Tecnólogo em Gestão Financeira", meta: "UNICID · diploma · 2022 – dez/2023", image: "/img/diploma-gestao-financeira.jpg" },
    { title: "Curso Superior de Tecnologia (CST) em Gestão Comercial", meta: "Fatec Ipiranga Pastor Eneas Tognini · jan/2022 – mar/2024" },
  ],
  certificacoes: [
    { title: "Inbound Sales", meta: "HubSpot Academy · válida até fev/2028" },
    { title: "Revenue Operations", meta: "HubSpot Academy · válida até fev/2027" },
    { title: "Sales Enablement", meta: "HubSpot Academy · válida até abr/2027" },
  ],
};

export const stack = [
  { title: "CRM & Revenue Operations", tags: ["HubSpot", "Salesforce", "Pipedrive"] },
  { title: "Automação & IA", tags: ["n8n", "Make", "Google Apps Script", "Groq", "Gemini", "ChatGPT"] },
  { title: "Dados & BI", tags: ["Metabase", "Power BI", "Looker Studio", "SQL"] },
  { title: "Growth & Gestão", tags: ["Google Chat", "UTM Tracking", "BPMN"] },
];

export const companyBadges: Record<string, { initials: string; color: string }> = {
  "Gocase Brasil": { initials: "GB", color: "#2fd4e8" },
  "HUB&OPS": { initials: "HO", color: "#60a5fa" },
  "Academia Lendár[IA]": { initials: "AL", color: "#c084fc" },
  Rocketseat: { initials: "RS", color: "#fb923c" },
  "Minha Biblioteca": { initials: "MB", color: "#34d399" },
  "Black Box": { initials: "BB", color: "#94a3b8" },
  "Tribunal de Justiça de São Paulo": { initials: "TJ", color: "#f87171" },
};

function startYear(period: string): string {
  const match = period.match(/\d{4}/);
  return match ? match[0] : "";
}

export const experienceByYear: { year: string; items: ExperienceItem[] }[] = (() => {
  const map = new Map<string, ExperienceItem[]>();
  for (const item of experience) {
    const year = startYear(item.period);
    if (!map.has(year)) map.set(year, []);
    map.get(year)!.push(item);
  }
  return Array.from(map.entries())
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([year, items]) => ({ year, items }));
})();
