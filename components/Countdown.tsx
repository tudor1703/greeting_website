"use client";

import { useEffect, useState } from "react";
import { MotionSection } from "./MotionSection";

function getElapsed(start: string) {
  const diff = Math.max(0, Date.now() - new Date(start).getTime());
  return {
    zile: Math.floor(diff / 86400000),
    ore: Math.floor((diff / 3600000) % 24),
    minute: Math.floor((diff / 60000) % 60),
    secunde: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown({ start }: { start: string }) {
  const [time, setTime] = useState(() => getElapsed(start));
  useEffect(() => {
    const id = window.setInterval(() => setTime(getElapsed(start)), 1000);
    return () => window.clearInterval(id);
  }, [start]);

  return (
    <MotionSection className="px-5 py-24">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[3rem] bg-rose-900 px-6 py-16 text-center text-white shadow-2xl shadow-rose-950/25 sm:px-12">
        <p className="text-xs font-semibold uppercase tracking-[.3em] text-rose-200">De când a început povestea noastră</p>
        <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">Fiecare secundă contează</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Object.entries(time).map(([label, value]) => (
            <div key={label} className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <div className="font-serif text-4xl font-semibold sm:text-5xl">{value}</div>
              <div className="mt-2 text-xs uppercase tracking-[.18em] text-rose-200">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
