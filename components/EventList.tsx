import Link from "next/link";
import { EVENTS } from "@/lib/events";

export function EventList() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          PRÓXIMOS <span className="text-blue-500">ROLÊS</span>
        </h2>
        <p className="text-zinc-400 mt-2 text-sm sm:text-base">
          Garanta seu ingresso para as melhores festas e festivais da temporada.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EVENTS.map((event) => {
          const dateObj = new Date(event.date);
          const day = dateObj.getDate();
          const month = dateObj.toLocaleDateString("pt-BR", { month: "short" }).toUpperCase();

          return (
            <Link
              key={event.id}
              href={`/${event.slug}`}
              className="group flex flex-col bg-[#090e1b] border border-blue-950 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,149,255,0.2)] hover:-translate-y-1"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#090e1b] via-transparent to-transparent z-10 opacity-80" />
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 z-20 bg-blue-600/90 text-white rounded-xl px-3 py-1.5 flex flex-col items-center justify-center shadow-lg backdrop-blur-md">
                  <span className="text-lg font-black leading-none">{day}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{month}</span>
                </div>
                <div className="absolute top-3 right-3 z-20 bg-black/60 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-md border border-blue-500/30">
                  {event.city}
                </div>
              </div>

              <div className="flex flex-col flex-1 p-5 justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                    {event.subtitle}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-blue-950 flex items-center justify-between">
                  <span className="text-xs text-zinc-400 font-medium">{event.location}</span>
                  <span className="text-sm font-bold text-blue-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Ver Rolê →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
