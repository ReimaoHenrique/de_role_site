export function Footer() {
  const currentYear = 2026;
  return (
    <footer className="border-t border-blue-950/60 py-10 bg-[#02040b] text-center text-xs text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center gap-3">
        <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="De Rolê Logo"
            className="h-9 w-9 rounded-xl object-cover shadow-[0_0_8px_rgba(0,149,255,0.2)]"
          />
          <span className="font-black tracking-wider text-base text-white">
            DE ROLÊ <span className="text-blue-500">PRODUÇÕES</span>
          </span>
        </div>
        <p>© {currentYear} De Rolê Produções. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
