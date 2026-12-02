import { getProposals } from "@/lib/proposals";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProposalAuthWrapper } from "@/components/ProposalAuthWrapper";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Propostas Comerciais | De Rolê Produções",
  description: "Área restrita de propostas comerciais e projetos.",
};

export default function ProposalsIndexPage() {
  const proposals = getProposals();
  const currentYear = 2026;

  return (
    <ProposalAuthWrapper>
      <div className="min-h-screen bg-[#030611] text-zinc-100 flex flex-col selection:bg-blue-600 selection:text-white">
        <Header showNav={false} />

        <main className="max-w-5xl mx-auto px-4 py-16 flex-1 w-full">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-950/80 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-blue-400 text-xs font-semibold mb-4 tracking-wide">
              🔒 ÁREA AUTORIZADA
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
              PROPOSTAS <span className="text-blue-500">COMERCIAIS</span>
            </h1>
            <p className="text-zinc-400 mt-2 text-sm sm:text-base">
              Selecione abaixo a proposta detalhada para visualização e aprovação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {proposals.map((proposal) => {
              const dateObj = new Date(proposal.date);
              const day = dateObj.getDate();
              const month = dateObj.toLocaleDateString("pt-BR", { month: "short" }).toUpperCase();

              return (
                <Link
                  key={proposal.id}
                  href={`/proposta/${proposal.slug}`}
                  className="group flex flex-col bg-[#090e1b] border border-blue-950 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,149,255,0.2)] hover:-translate-y-1"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090e1b] via-transparent to-transparent z-10 opacity-80" />
                    <img
                      src={proposal.image}
                      alt={proposal.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 z-20 bg-blue-600/90 text-white rounded-xl px-3 py-1.5 flex flex-col items-center justify-center shadow-lg backdrop-blur-md">
                      <span className="text-lg font-black leading-none">{day}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider">{month}</span>
                    </div>
                    <div className="absolute top-3 right-3 z-20 bg-black/60 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-md border border-blue-500/30">
                      {proposal.status}
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 p-6 justify-between">
                    <div>
                      <div className="text-xs text-blue-400 font-bold mb-1">{proposal.client}</div>
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {proposal.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                        {proposal.subtitle}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-blue-950 flex items-center justify-between">
                      <span className="text-xs text-zinc-400 font-medium">Investimento: {proposal.investment}</span>
                      <span className="text-sm font-bold text-blue-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Ver Proposta →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </main>

        <Footer />
      </div>
    </ProposalAuthWrapper>
  );
}
