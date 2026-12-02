export interface EventData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  date: string; // ISO string or human readable
  time: string;
  location: string;
  city: string;
  image: string;
  description: string;
  lineup: string[];
  ticketUrl: string;
  price: string;
}

export const EVENTS: EventData[] = [
  {
    id: "1",
    slug: "sunset-electronic-festival",
    title: "Sunset Electronic Festival",
    subtitle: "A maior experiência de música eletrônica ao ar livre",
    date: "2026-06-20T16:00:00",
    time: "16:00 - 06:00",
    location: "Arena Beira Rio",
    city: "São Paulo, SP",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop",
    description: "Prepare-se para 14 horas non-stop com os maiores nomes da música eletrônica mundial em um cenário deslumbrante ao pôr do sol.",
    lineup: ["Vintage Culture", "Alok", "CAT Dealers", "SEVEK", "Chemical Surf"],
    ticketUrl: "https://tickets.derole.club/",
    price: "R$ 120,00"
  },
  {
    id: "2",
    slug: "neon-vibe-party",
    title: "Neon Vibe Party",
    subtitle: "Fluorescent lights & deep bass",
    date: "2026-04-15T22:00:00",
    time: "22:00 - 05:00",
    location: "Club Under",
    city: "Rio de Janeiro, RJ",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
    description: "Uma noite imersiva com tintas neon, luz negra, intervenções artísticas e muito tech house e techno.",
    lineup: ["ANNA", "Mochakk", "Beltran"],
    ticketUrl: "https://tickets.derole.club/",
    price: "R$ 90,00"
  },
  {
    id: "3",
    slug: "baile-do-role",
    title: "Baile do Rolê",
    subtitle: "O melhor do funk, trap e pop",
    date: "2026-03-10T21:00:00",
    time: "21:00 - 04:00",
    location: "Galpão Industrial",
    city: "Belo Horizonte, MG",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop",
    description: "Aquela festa raiz com som estourado, open bar nas primeiras horas e os DJs mais pesados da cena urbana.",
    lineup: ["DJ GBR", "MC Kevin o Chris", "Triz"],
    ticketUrl: "https://tickets.derole.club/",
    price: "R$ 70,00"
  },
  {
    id: "4",
    slug: "solaris-trance-festival",
    title: "Solaris Trance Festival",
    subtitle: "12 horas de Full On, Progressive e Psytrance na natureza",
    date: "2026-08-12T14:00:00",
    time: "14:00 - 02:00",
    location: "Fazenda Vale Verde",
    city: "Campinas, SP",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
    description: "Uma imersão completa na psicodelia com palco imersivo, decoração futurista, som turbinado e os maiores expoentes do trance mundial.",
    lineup: ["Vini Vici", "Astrix", "Liquid Soul", "Infected Mushroom", "Bliss"],
    ticketUrl: "https://tickets.derole.club/",
    price: "R$ 150,00"
  }
];

export function getNextEvent(): EventData {
  return EVENTS[0];
}

export function getEventBySlug(slug: string): EventData | undefined {
  return EVENTS.find(e => e.slug === slug);
}
