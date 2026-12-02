"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getProposals } from "@/lib/proposals";

const PROPOSAL_PASSWORD = "9kR#2vL$8mP!w4X%q7";

export function ProposalHashModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash === "#proposta" || hash === "#propostas") {
        setIsOpen(true);
        const auth = sessionStorage.getItem("derole_proposta_auth");
        if (auth === "true") {
          setIsAuthenticated(true);
        }
      } else {
        setIsOpen(false);
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === PROPOSAL_PASSWORD) {
      sessionStorage.setItem("derole_proposta_auth", "true");
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    window.location.hash = "";
  };

  if (!isOpen) return null;

  const proposals = getProposals();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#030611] border border-blue-500/30 rounded-3xl p-6 sm:p-10 shadow-[0_0_60px_rgba(0,149,255,0.2)] text-zinc-100">
        <button
          onClick={closeModal}
          className="absolute top-6 right-6 text-zinc-400 hover:text-white text-xl font-bold bg-blue-950/50 hover:bg-blue-900 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
        >
          ✕
        </button>

        {!isAuthenticated ? (
          <div className="max-w-md mx-auto py-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 text-blue-400 mb-4 font-bold text-lg">
                🔒
              </div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                Área Restrita
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm mt-2">
                Insira a senha de 18 dígitos para visualizar as propostas comerciais.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                  placeholder="Senha de acesso"
                  className="w-full bg-[#080d1e] border border-blue-950 focus:border-blue-500 rounded-2xl px-4 py-3 text-white placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-mono"
                  autoFocus
                />
                {error && (
                  <p className="text-red-400 text-xs mt-2 pl-1">
                    Senha incorreta. Tente novamente.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-2xl shadow-[0_0_20px_rgba(0,149,255,0.4)] transition-all hover:scale-[1.02] text-sm"
              >
                Acessar Propostas
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-blue-950/80 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-blue-400 text-xs font-semibold mb-4 tracking-wide">
                🔒 ÁREA AUTORIZADA
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight uppercase">
                PROPOSTAS <span className="text-blue-500">COMERCIAIS</span>
              </h2>
              <p className="text-zinc-400 mt-2 text-sm">
                Selecione abaixo a proposta para visualização detalhada.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {proposals.map((proposal) => {
                const dateObj = new Date(proposal.date);
                const day = dateObj.getDate();
                const month = dateObj.toLocaleDateString("pt-BR", { month: "short" }).toUpperCase();

                return (
                  <Link
                    key={proposal.id}
                    href={`/propostas/${proposal.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="group flex flex-col bg-[#090e1b] border border-blue-950 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,149,255,0.2)] hover:-translate-y-1"
                  >
                    <div className="relative h-44 w-full overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090e1b] via-transparent to-transparent z-10 opacity-80" />
                      <img
                        src={proposal.image}
                        alt={proposal.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 z-20 bg-blue-600/90 text-white rounded-xl px-2.5 py-1 flex flex-col items-center justify-center shadow-lg backdrop-blur-md">
                        <span className="text-base font-black leading-none">{day}</span>
                        <span className="text-[9px] font-bold uppercase tracking-wider">{month}</span>
                      </div>
                      <div className="absolute top-3 right-3 z-20 bg-black/60 text-blue-400 text-xs font-semibold px-2.5 py-0.5 rounded-full backdrop-blur-md border border-blue-500/30">
                        {proposal.status}
                      </div>
                    </div>

                    <div className="flex flex-col flex-1 p-5 justify-between">
                      <div>
                        <div className="text-[11px] text-blue-400 font-bold mb-1">{proposal.client}</div>
                        <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                          {proposal.title}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                          {proposal.subtitle}
                        </p>
                      </div>

                      <div className="pt-3 mt-3 border-t border-blue-950 flex items-center justify-between">
                        <span className="text-[11px] text-zinc-400 font-medium">Inv: {proposal.investment}</span>
                        <span className="text-xs font-bold text-blue-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          Ver Proposta →
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
