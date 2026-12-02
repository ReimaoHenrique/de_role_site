"use client";

import { useState, useEffect, ReactNode } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

interface ProposalAuthWrapperProps {
  children: ReactNode;
  proposalPassword?: string;
  slug?: string;
}

const MASTER_PASSWORD = "9kR#2vL$8mP!w4X%q7";

export function ProposalAuthWrapper({ children, proposalPassword = MASTER_PASSWORD, slug = "general" }: ProposalAuthWrapperProps) {
  const sessionKey = `derole_prop_auth_${slug}`;
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem(sessionKey) === "true" || sessionStorage.getItem("derole_proposta_auth") === "true";
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    try {
      const auth = sessionStorage.getItem(sessionKey) || sessionStorage.getItem("derole_proposta_auth");
      if (auth === "true") {
        setIsAuthenticated(true);
      }
    } catch (e) {
      console.error(e);
    }
  }, [sessionKey]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === proposalPassword || password === MASTER_PASSWORD) {
      try {
        sessionStorage.setItem(sessionKey, "true");
        sessionStorage.setItem("derole_proposta_auth", "true");
      } catch {}
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#030611] text-zinc-100 flex flex-col selection:bg-blue-600 selection:text-white">
        <Header showNav={false} />
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-md bg-gradient-to-b from-[#080d1e] to-[#040712] border border-blue-500/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(0,149,255,0.15)]">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 text-blue-400 mb-4 font-bold text-lg">
                🔒
              </div>
              <h1 className="text-2xl font-black text-white uppercase tracking-tight">
                Área Restrita
              </h1>
              <p className="text-zinc-400 text-xs sm:text-sm mt-2">
                Insira a senha específica ou master para visualizar esta proposta.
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
                  className="w-full bg-[#030611] border border-blue-950 focus:border-blue-500 rounded-2xl px-4 py-3 text-white placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-mono"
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
                Acessar Proposta
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link href="/" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
                ← Voltar para o site principal
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return <>{children}</>;
}
