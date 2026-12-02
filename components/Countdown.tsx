"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function Countdown({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (!mounted) {
    return (
      <div className="flex gap-2 sm:gap-4 justify-center flex-wrap">
        {["Dias", "Horas", "Min", "Seg"].map((label) => (
          <div key={label} className="flex flex-col items-center bg-[#070b19] border border-blue-900/40 rounded-xl px-3 sm:px-4 py-3 min-w-[64px] sm:min-w-[76px]">
            <span className="text-xl sm:text-2xl font-black text-blue-400">--</span>
            <span className="text-[10px] sm:text-xs text-zinc-400 uppercase tracking-widest">{label}</span>
          </div>
        ))}
      </div>
    );
  }

  const items = [
    { label: "Dias", value: timeLeft.days },
    { label: "Horas", value: timeLeft.hours },
    { label: "Min", value: timeLeft.minutes },
    { label: "Seg", value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-2 sm:gap-4 justify-center flex-wrap">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center bg-gradient-to-b from-[#0e1628] to-[#060a14] border border-blue-500/30 shadow-[0_0_20px_rgba(0,149,255,0.15)] rounded-2xl px-3 sm:px-6 py-3 sm:py-4 min-w-[64px] sm:min-w-[90px] backdrop-blur-md"
        >
          <span className="text-xl sm:text-4xl font-black text-white tracking-tight">
            {String(item.value).padStart(2, "0")}
          </span>
          <span className="text-[9px] sm:text-xs text-blue-400 font-semibold uppercase tracking-wider mt-1">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
