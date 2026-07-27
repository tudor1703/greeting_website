import { Heart } from "lucide-react";
import { MotionSection } from "./MotionSection";
import type { Gift } from "./types";

export function Story({ timeline }: { timeline: Gift["timeline"] }) {
  return (
    <MotionSection id="story" className="px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center"><p className="eyebrow">Capitolele noastre</p><h2 className="section-title">Povestea noastră</h2></div>
        <div className="relative before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-rose-300 before:via-rose-700 before:to-transparent md:before:left-1/2">
          {timeline.map((item, index) => (
            <div key={item.title} className={`relative mb-10 grid md:grid-cols-2 ${index % 2 ? "md:[&>div:first-child]:col-start-2" : ""}`}>
              <span className="absolute left-5 top-7 z-10 -translate-x-1/2 rounded-full bg-rose-800 p-2 text-white shadow-lg md:left-1/2"><Heart className="h-3.5 w-3.5 fill-current" /></span>
              <div className={`${index % 2 ? "md:pl-12" : "pl-12 md:pl-0 md:pr-12"}`}>
                <div className="glass-card p-6 transition duration-300 hover:-translate-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[.2em] text-rose-700 dark:text-rose-300">{item.date}</p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-rose-950 dark:text-rose-50">{item.title}</h3>
                  <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-300">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
