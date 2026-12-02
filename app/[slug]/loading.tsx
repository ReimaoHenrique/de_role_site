export default function Loading() {
  return (
    <div className="min-h-screen bg-[#030611] text-zinc-100 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin shadow-[0_0_20px_rgba(0,149,255,0.4)]" />
        <p className="text-zinc-400 font-medium text-sm tracking-wide">Carregando rolê...</p>
      </div>
    </div>
  );
}
