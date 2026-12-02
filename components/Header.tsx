import Link from "next/link";

interface HeaderProps {
  showNav?: boolean;
}

export function Header({ showNav = false }: HeaderProps) {
  return (
    <header className="w-full border-b border-blue-950/60 bg-[#030611]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 group min-w-0">
          <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-gradient-to-tr from-blue-700 to-blue-400 flex items-center justify-center shadow-[0_0_15px_rgba(0,149,255,0.4)] group-hover:scale-105 transition-transform flex-shrink-0">
            <span className="text-white font-black text-sm sm:text-lg">DR</span>
          </div>
          <span className="font-black tracking-wider text-sm sm:text-lg text-white truncate">
            DE ROLÊ <span className="text-blue-500 hidden sm:inline">PRODUÇÕES</span>
          </span>
        </Link>

        {showNav ? (
          <>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
              <Link href="/" className="text-white hover:text-blue-400 transition-colors">Início</Link>
              <a href="#eventos" className="hover:text-blue-400 transition-colors">Próximos Rolês</a>
              <a href="#sobre" className="hover:text-blue-400 transition-colors">A Produtora</a>
            </nav>
            <a
              href="#eventos"
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 sm:px-4 py-2 rounded-xl shadow-[0_0_15px_rgba(0,149,255,0.2)] transition-all hover:scale-105 flex-shrink-0"
            >
              Comprar Ingressos
            </a>
          </>
        ) : (
          <Link
            href="/"
            className="text-xs sm:text-sm font-semibold text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 flex-shrink-0"
          >
            ← <span className="hidden sm:inline">Voltar para</span> Início
          </Link>
        )}
      </div>
    </header>
  );
}
