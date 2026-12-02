export interface ProposalData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  client: string;
  date: string;
  validUntil: string;
  time: string;
  location: string;
  city: string;
  image: string;
  description: string;
  deliverables: string[];
  investment: string;
  status: string;
  password: string;
}

export const PROPOSALS: ProposalData[] = [
  {
    id: "1",
    slug: "parceria-master-2026",
    title: "Parceria Master & Patrocínio 2026",
    subtitle: "Proposta comercial exclusiva para cota principal da temporada De Rolê",
    client: "Marca Parceira / Investidor",
    date: "2026-03-01T00:00:00",
    validUntil: "2026-04-30T23:59:59",
    time: "Temporada 2026",
    location: "São Paulo & Rio de Janeiro",
    city: "Nacional",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop",
    description: "Proposta estratégica de patrocínio master para o circuito de eventos De Rolê Produções 2026, abrangendo visibilidade de marca em todos os festivais, ativações exclusivas no backstage e campanhas digitais integradas.",
    deliverables: [
      "Exposição da marca em todos os backdrops e materiais de divulgação",
      "Cota de 50 ingressos VIP por edição do festival",
      "Espaço exclusivo de ativação de marca de 50m² nos eventos",
      "Menção em todas as campanhas de mídia paga (Meta Ads e TikTok Ads)",
      "Relatório pós-evento com métricas de alcance e engajamento"
    ],
    investment: "R$ 150.000,00",
    status: "Em Análise",
    password: "master2026@rolessp"
  },
  {
    id: "2",
    slug: "producao-festival-corporativo",
    title: "Festival Corporativo Customizado",
    subtitle: "Projeto de evento fechado e imersivo para confraternização corporativa",
    client: "Empresa Cliente",
    date: "2026-05-15T18:00:00",
    validUntil: "2026-05-01T23:59:59",
    time: "18:00 - 04:00",
    location: "Espaço Villa Verde",
    city: "São Paulo, SP",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
    description: "Proposta técnica e artística para a realização de festival corporativo exclusivo para 2.000 colaboradores, incluindo palco completo, sonorização de alta performance, bar open bar premium e curadoria artística.",
    deliverables: [
      "Curadoria completa de DJs e atrações musicais",
      "Projeto de cenografia e iluminação cênica personalizada",
      "Gestão de bar, brigada de segurança e equipe médica",
      "Produção executiva e coordenação geral do evento",
      "Plataforma de credenciamento digital com QR Code"
    ],
    investment: "R$ 220.000,00",
    status: "Aguardando Aprovação",
    password: "corp2026#villaverde"
  },
  {
    id: "3",
    slug: "locacao-parceria-arena-club",
    title: "Parceria de Locação & Exclusividade - Arena Club",
    subtitle: "Proposta comercial para locação de espaço e coprodução de eventos na principal casa de shows",
    client: "Diretoria Arena Club",
    date: "2026-07-10T15:00:00",
    validUntil: "2026-06-15T23:59:59",
    time: "22:00 - 06:00",
    location: "Arena Club SP",
    city: "São Paulo, SP",
    image: "https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=1200&auto=format&fit=crop",
    description: "Proposta de parceria estratégica para ocupação e coprodução de eventos mensais na casa de eventos Arena Club, incluindo fornecimento de estrutura técnica de som e luz, equipe de operação e divisão de bilheteria.",
    deliverables: [
      "Exclusividade de data para 12 edições anuais aos sábados",
      "Uso completo do rider técnico (Som L-Acoustics e Painel LED P3)",
      "Equipe de brigada, portaria e limpeza inclusa na operação",
      "Divisão otimizada de receita de bar e bilheteria (50/50)",
      "Campanha de marketing conjunta nas redes oficiais da casa"
    ],
    investment: "R$ 85.000,00 por edição",
    status: "Em Negociação",
    password: "arenaclub77#sp"
  }
];

export function getProposals(): ProposalData[] {
  return PROPOSALS;
}

export function getProposalBySlug(slug: string): ProposalData | undefined {
  return PROPOSALS.find(p => p.slug === slug);
}
