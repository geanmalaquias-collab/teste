import ClientFeedback, { type Testimonial, type TestimonialColumn } from "@/components/ui/testimonial";

// The recommendations shown on Gean's LinkedIn profile (visibility on), as their authors wrote them.
// Only plain typos were fixed: "Jean" → "Gean", "professional", "Hubpost", "ruma referencia".
const FRAN: Testimonial = {
  name: "Fran Martins",
  role: "Head de Produto, Academia Lendár[IA]",
  photo: "/img/recs/fran-martins.webp",
  quote: ["Super recomendo, profissional ímpar e que tem visão não somente da sua função, vê além, e hoje, isso é raro."],
};

const LUCAS: Testimonial = {
  name: "Lucas Guerra",
  role: "Gerente Geral, Gocase",
  photo: "/img/recs/lucas-guerra.webp",
  quote: [
    "Tive o prazer de trabalhar com o Gean na GOCASE, onde construímos uma parceria muito forte entre Growth e Comercial em projetos estratégicos que geraram excelentes resultados.",
    "O Gean é um profissional que une conhecimento técnico, visão de negócio e uma capacidade rara de transformar dados em decisões práticas. Além da competência, sempre foi alguém colaborativo, aberto ao diálogo e focado em encontrar soluções, o que fez toda a diferença na execução dos nossos projetos.",
    "Recomendo o Gean pela sua excelência profissional e pela confiança que transmite em qualquer desafio que assume. É, sem dúvida, um dos profissionais com quem eu trabalharia novamente.",
  ],
};

const LIDERRY: Testimonial = {
  name: "Liderry Quintão",
  role: "Head de Vendas",
  photo: "/img/recs/liderry-quintao.webp",
  quote: [
    "Gean é um profissional fora da curva. Muita maturidade e senioridade. Foi a pessoa com que trabalhei que mais entende HubSpot. Foi responsável por colocar o eixo a nossa operação de vendas dentro do HubSpot.",
    "Onde estiver com certeza será uma referência.",
  ],
};

const JOSI: Testimonial = {
  name: "Josi Assis",
  role: "Liderou o Gean na Rocketseat",
  photo: "/img/recs/josi-assis.webp",
  quote: [
    "Tive a honra de liderar o Gean na Rocketseat. Foi um prazer trabalhar com ele que sempre foi muito cuidadoso e habilidoso em fazer as entregas. Gerou impacto ao construir todos os nossos painéis mais estratégicos e ao ajudar a construir diversas iniciativas que ajudaram a gente a bater metas importantes. Recomendo demais todo o trabalho técnico que ele proporciona. Por aqui deixou um belo legado.",
  ],
};

const TIAGO: Testimonial = {
  name: "Tiago Delgado Ramos",
  role: "Planejamento de Vendas e GTM",
  photo: "/img/recs/tiago-delgado-ramos.webp",
  quote: [
    "Tive a oportunidade de trabalhar com o Gean desde janeiro de 2023, quando o contratei para a estruturação da Operações de Vendas. Desde o início, ele se destacou como um profissional fora da curva, combinando aprendizado rápido, profissionalismo exemplar e entregas impecáveis.",
    "Uma das características mais marcantes do Gean é sua curiosidade e atenção aos detalhes. Ele tem a capacidade de mapear e compreender profundamente os processos, garantindo uma visão completa da operação e antecipando possíveis desafios. Essa habilidade foi essencial para a estruturação e aprimoramento das rotinas comerciais, além de ter sido peça-chave na implementação e evolução da ferramenta de CRM, tornando os fluxos de trabalho muito mais eficientes.",
    "Além de sua forte conexão com os resultados comerciais, Gean demonstrou um olhar atento para cada etapa do processo, garantindo que nada passasse despercebido. Sua excelente comunicação e habilidade de relacionamento permitiram uma interação fluida entre áreas estratégicas ao comercial como financeiro, marketing, sucesso do cliente e tecnologia, criando um ambiente colaborativo e produtivo.",
    "Gean é um profissional que agrega imenso valor a qualquer equipe. Sempre que tiver a oportunidade, sei que contar com ele no time será um grande diferencial!",
  ],
};

const DANILO: Testimonial = {
  name: "Danilo Mello",
  role: "Gestão e estratégia comercial",
  photo: "/img/recs/danilo-mello.webp",
  quote: [
    "Gean é um profissional proativo e envolvido com os processos que lhe compete. Procura ouvir feedbacks para seu crescimento profissional e está sempre a disposição para ajudar e sugerir melhorias em prol da equipe.",
  ],
};

const COLUMNS: TestimonialColumn[] = [
  [
    { tone: "grid", grow: 7, item: LUCAS },
    { tone: "accent", grow: 3, item: FRAN },
  ],
  [
    { tone: "plain", item: JOSI },
    { tone: "plain", item: LIDERRY },
    { tone: "plain", item: DANILO },
  ],
  [{ tone: "grid", grow: 7, item: TIAGO }],
];

export function Recommendations() {
  return (
    <ClientFeedback
      title="Recomendações"
      subtitle={
        <>
          Seis gestores diretos, nas palavras deles.{" "}
          <a
            className="text-primary"
            href="https://www.linkedin.com/in/geanmalaquias/details/recommendations/"
          >
            Ver no LinkedIn
          </a>
        </>
      }
      columns={COLUMNS}
    />
  );
}
