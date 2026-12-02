import { getNextEvent } from "@/lib/events";
import { Countdown } from "@/components/Countdown";
import { EventList } from "@/components/EventList";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.derole.club"),
  title: "De Rolê Produções | Festas e Festivais de Música",
  description: "As melhores experiências, grandes festivais de música eletrônica e festas underground exclusivas. Garanta seu ingresso!",
  openGraph: {
    title: "De Rolê Produções",
    description: "As melhores experiências, grandes festivais de música eletrônica e festas underground exclusivas.",
    url: "https://www.derole.club",
    siteName: "De Rolê Produções",
    images: [
      {
        url: "/api/og?title=De+Rolê+Produções&date=2026-06-20T16:00:00&city=Brasil&image=https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "De Rolê Produções",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "De Rolê Produções",
    description: "As melhores experiências, grandes festivais de música eletrônica e festas underground exclusivas.",
    images: ["/api/og?title=De+Rolê+Produções&date=2026-06-20T16:00:00&city=Brasil&image=https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop"],
  },
};

export default function Home() {
  const nextEvent = getNextEvent();
  const currentYear = 2026;

  return (
    <div className="min-h-screen bg-[#030611] text-zinc-100 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <Header showNav={true} />

      {/* Hero / Next Event Section */}
      <section className="relative overflow-hidden pt-12 pb-20 border-b border-blue-950/40">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#1e3a8a_1px,transparent_1px)] [background-size:32px_32px] opacity-15" />
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 bg-blue-950/80 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-blue-400 text-xs font-semibold mb-4 tracking-wide shadow-inner">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
              PRÓXIMO DESTAQUE DA CENA
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight uppercase leading-none">
              {nextEvent.title}
            </h1>
            <p className="text-zinc-400 mt-4 text-base sm:text-lg">
              {nextEvent.subtitle}
            </p>
          </div>

          {/* Countdown & CTA Card */}
          <div className="bg-gradient-to-b from-[#080d1e] to-[#040712] border border-blue-500/20 rounded-3xl p-6 sm:p-10 shadow-[0_0_50px_rgba(0,149,255,0.15)] max-w-4xl mx-auto backdrop-blur-md">
            <div className="text-center mb-8">
              <span className="text-xs uppercase font-bold tracking-widest text-zinc-400">Contagem regressiva para o rolê</span>
            </div>
            
            <Countdown targetDate={nextEvent.date} />

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={`/${nextEvent.slug}`}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold text-base px-8 py-4 rounded-2xl shadow-[0_0_25px_rgba(0,149,255,0.4)] transition-all hover:scale-105 text-center"
              >
                Ver Detalhes & Ingressos
              </Link>
              <a
                href={nextEvent.ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#0a1024] hover:bg-[#111936] text-blue-400 border border-blue-500/30 font-bold text-base px-8 py-4 rounded-2xl transition-all text-center"
              >
                Comprar Agora ({nextEvent.price})
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* All Events Section */}
      <section id="eventos" className="py-12">
        <EventList />
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 border-t border-blue-950/60 bg-[#02040b]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">
            A Produtora <Link href="/propostas" className="text-blue-500 hover:text-blue-400 transition-colors cursor-pointer">De Rolê</Link>
          </h2>
          <p className="text-zinc-400 mt-4 text-base leading-relaxed">
            Nós criamos experiências inesquecíveis. Desde grandes festivais de música eletrônica até festas underground exclusivas. Produção de alto padrão, som de última geração e os melhores encontros da cena.
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
