"use client";

import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { GiftIcon, Heart } from "lucide-react";
import { useState } from "react";
import { MotionSection } from "./MotionSection";

export function FinalSurprise({ message, recipient }: { message: string; recipient: string }) {
  const [open, setOpen] = useState(false);
  const reveal = () => {
    setOpen(true);
    confetti({ particleCount: 130, spread: 85, origin: { y: .65 }, scalar: .9 });
    window.setTimeout(() => confetti({ particleCount: 70, angle: 60, spread: 60, origin: { x: 0 } }), 250);
    window.setTimeout(() => confetti({ particleCount: 70, angle: 120, spread: 60, origin: { x: 1 } }), 250);
  };
  return (
    <MotionSection className="px-5 py-24">
      <div className="mx-auto max-w-5xl text-center"><p className="eyebrow">Ultimul capitol</p><h2 className="section-title">Mai este o surpriză</h2>
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button key="gift" exit={{ scale: .7, opacity: 0, rotate: -8 }} onClick={reveal} className="mx-auto mt-10 grid h-64 w-64 place-items-center rounded-[3rem] bg-gradient-to-br from-rose-600 to-rose-950 text-white shadow-2xl shadow-rose-950/30 transition hover:-translate-y-2 hover:rotate-2">
              <span><GiftIcon className="mx-auto h-20 w-20" /><span className="mt-5 block font-serif text-2xl">Deschide cadoul</span></span>
            </motion.button>
          ) : (
            <motion.div key="message" initial={{ scale: .7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", damping: 16 }} className="glass-card mx-auto mt-10 max-w-3xl p-10 sm:p-16">
              <Heart className="mx-auto h-14 w-14 fill-rose-700 text-rose-700 dark:fill-rose-300 dark:text-rose-300" />
              <p className="mt-7 font-serif text-4xl font-semibold leading-tight text-rose-950 dark:text-white sm:text-6xl">{message}</p>
              <p className="mt-6 text-zinc-500 dark:text-zinc-400">Pentru tine, {recipient}.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionSection>
  );
}
