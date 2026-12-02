import Link from "next/link";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-blue-950/60 py-8 bg-[#02040b] text-center text-xs text-zinc-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 space-y-2">
        <p>© {currentYear} De Rolê Produções. Todos os direitos reservados.</p>
        <p className="text-zinc-500 font-medium">
          Desenvolvido pela <span className="text-blue-400 font-semibold">DataSynk</span> — Soluções digitais, infraestrutura e inovação tecnológica para o mercado de entretenimento e grandes eventos.
        </p>
        <div>
          <Link
            href="/propostas"
            className="text-zinc-800 hover:text-zinc-600 transition-colors select-none text-[10px]"
            title="Propostas Comerciais"
          >
            ·
          </Link>
        </div>
      </div>
    </footer>
  );
}
