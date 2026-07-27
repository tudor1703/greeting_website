"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { MotionSection } from "./MotionSection";

export function Letter({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    let index = 0;
    const id = window.setInterval(() => {
      index += 2;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) window.clearInterval(id);
    }, 18);
    return () => window.clearInterval(id);
  }, [started, text]);

  return (
    <MotionSection id="letter" className="px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center"><p className="eyebrow">Cuvinte din inimă</p><h2 className="section-title">O scrisoare pentru tine</h2></div>
        <motion.div onViewportEnter={() => setStarted(true)} viewport={{ once: true }} className="relative overflow-hidden rounded-[2.5rem] border border-amber-100 bg-[#fffdf6] p-7 shadow-2xl shadow-rose-950/10 dark:border-white/10 dark:bg-[#21171a] sm:p-12">
          <div className="absolute inset-y-0 left-10 w-px bg-rose-200/80 dark:bg-rose-300/10" />
          <div className="absolute inset-0 opacity-25 [background-image:repeating-linear-gradient(transparent,transparent_31px,#e7d8cf_32px)] dark:opacity-10" />
          <p className="relative z-10 min-h-[390px] whitespace-pre-wrap pl-8 font-serif text-xl leading-8 text-zinc-700 dark:text-zinc-200 sm:text-2xl sm:leading-9">
            {displayed}<span className="ml-1 inline-block h-6 w-px animate-pulse bg-rose-700 align-middle" />
          </p>
        </motion.div>
      </div>
    </MotionSection>
  );
}
