import { getProposalBySlug, PROPOSALS } from "@/lib/proposals";
import { Countdown } from "@/components/Countdown";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProposalAuthWrapper } from "@/components/ProposalAuthWrapper";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROPOSALS.map((proposal) => ({
    slug: proposal.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const proposal = getProposalBySlug(slug);

  if (!proposal) {
    return {
      title: "Proposta não encontrada | De Rolê",
    };
  }

  const ogImageUrl = `/api/og?title=${encodeURIComponent(proposal.title)}&date=${encodeURIComponent(proposal.date)}&city=${encodeURIComponent(proposal.city)}&image=${encodeURIComponent(proposal.image)}`;

  return {
    title: `${proposal.title} | Proposta De Rolê Produções`,
    description: proposal.subtitle,
    openGraph: {
      title: proposal.title,
      description: proposal.subtitle,
      url: `https://www.derole.club/propostas/${proposal.slug}`,
      siteName: "De Rolê Produções",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: proposal.title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: proposal.title,
      description: proposal.subtitle,
      images: [ogImageUrl],
    },
  };
}

export default async function ProposalDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const proposal = getProposalBySlug(slug);

  if (!proposal) {
    notFound();
  }

  const dateObj = new Date(proposal.date);
  const formattedDate = dateObj.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const currentYear = 2026;

  return (
    <ProposalAuthWrapper proposalPassword={proposal.password} slug={proposal.slug}>
      <div className="min-h-screen bg-[#030611] text-zinc-100 flex flex-col selection:bg-blue-600 selection:text-white">
        {/* Header */}
        <Header showNav={false} />

        {/* Hero Banner */}
        <div className="relative h-[400px] sm:h-[500px] w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-[#030611] via-[#030611]/50 to-transparent z-10" />
          <div className="absolute inset-0 bg-blue-950/20 mix-blend-overlay z-10" />
          <img
            src={proposal.image}
            alt={proposal.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-8 left-0 right-0 z-20 max-w-5xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                {proposal.status}
              </div>
              <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-blue-500/30 text-zinc-300 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md">
                Cliente: {proposal.client}
              </div>
            </div>
            <h1 className="text-3xl sm:text-6xl font-black text-white uppercase tracking-tight leading-none drop-shadow-md">
              {proposal.title}
            </h1>
            <p className="text-zinc-300 text-lg sm:text-xl mt-2 font-medium drop-shadow">
              {proposal.subtitle}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto px-4 py-12 flex-1 w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left / Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Countdown card */}
            <div className="bg-gradient-to-b from-[#080d1e] to-[#040712] border border-blue-500/20 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(0,149,255,0.1)]">
              <h3 className="text-sm uppercase tracking-widest text-zinc-400 font-bold text-center mb-6">
                Validade da Proposta
              </h3>
              <Countdown targetDate={proposal.validUntil} />
            </div>

            {/* Description */}
            <div className="bg-[#070b19] border border-blue-950 rounded-3xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                Sobre o Projeto & Escopo
              </h2>
              <p className="text-zinc-300 leading-relaxed text-base">
                {proposal.description}
              </p>
            </div>

            {/* Deliverables */}
            {proposal.deliverables && proposal.deliverables.length > 0 && (
              <div className="bg-[#070b19] border border-blue-950 rounded-3xl p-6 sm:p-8">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  Itens & Entregáveis Inclusos
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {proposal.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0e1628] border border-blue-950/60 rounded-xl px-4 py-3.5 flex items-center gap-3 font-semibold text-zinc-200"
                    >
                      <span className="text-xs font-black text-blue-400">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right / Sidebar investment info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-b from-[#090e1b] to-[#040712] border border-blue-500/30 rounded-3xl p-6 shadow-[0_0_30px_rgba(0,149,255,0.15)] sticky top-24">
              <h3 className="text-lg font-black text-white uppercase tracking-tight mb-6">
                Detalhes & Investimento
              </h3>

              <div className="space-y-4 text-sm text-zinc-300">
                <div className="flex items-start gap-3 pb-3 border-b border-blue-950">
                  <span className="text-blue-400 font-bold">📅 Data / Vigência:</span>
                  <span className="capitalize">{formattedDate}</span>
                </div>
                <div className="flex items-start gap-3 pb-3 border-b border-blue-950">
                  <span className="text-blue-400 font-bold">⏰ Período:</span>
                  <span>{proposal.time}</span>
                </div>
                <div className="flex items-start gap-3 pb-3 border-b border-blue-950">
                  <span className="text-blue-400 font-bold">📍 Local / Escopo:</span>
                  <span>{proposal.location} - {proposal.city}</span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-zinc-400 font-medium">Investimento Total</span>
                  <span className="text-xl font-black text-blue-400">{proposal.investment}</span>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={`https://wa.me/5511999999999?text=${encodeURIComponent(`Olá, gostaria de aprovar/conversar sobre a proposta: ${proposal.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-[0_0_20px_rgba(0,149,255,0.4)] transition-all hover:scale-105 text-center"
                >
                  Aprovar / Falar com Produção
                </a>
                <p className="text-[11px] text-zinc-400 text-center mt-3">
                  Atendimento direto com a diretoria De Rolê Produções.
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ProposalAuthWrapper>
  );
}
