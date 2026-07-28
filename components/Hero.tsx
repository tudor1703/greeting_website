"use client";

import { motion } from "framer-motion";
import { ArrowDown, Heart } from "lucide-react";
import Image from "next/image";
import type { Gift } from "./types";

export function Hero({ gift }: { gift: Gift }) {
  const openGift = () => document.querySelector("#story")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="top" className="relative flex min-h-screen items-center px-5 pb-20 pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85 }}>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-200/70 bg-white/60 px-4 py-2 text-sm text-rose-800 shadow-sm backdrop-blur dark:border-rose-300/15 dark:bg-white/5 dark:text-rose-200">
            <Heart className="h-4 w-4 fill-current" /> O surpriză creată doar pentru tine
          </span>
          <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[.96] tracking-tight text-rose-950 dark:text-rose-50 sm:text-7xl lg:text-8xl">
            {gift.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">{gift.heroMessage}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button onClick={openGift} className="group inline-flex items-center gap-3 rounded-full bg-rose-800 px-6 py-3.5 font-medium text-white shadow-glow transition hover:-translate-y-1 hover:bg-rose-900">
              Deschide surpriza <ArrowDown className="h-4 w-4 transition group-hover:translate-y-1" />
            </button>
            <span className="inline-flex items-center rounded-full px-5 py-3 text-sm text-zinc-500 dark:text-zinc-400">Cu drag, {gift.sender}</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.88, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .15 }} className="relative mx-auto aspect-[4/5] w-full max-w-md">
          <div className="absolute inset-0 rotate-6 rounded-[3rem] bg-gradient-to-br from-rose-300 to-rose-900 opacity-25 blur-2xl" />
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[3rem] border border-white/60 bg-white/55 p-7 shadow-2xl shadow-rose-950/15 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <div className="text-sm uppercase tracking-[.28em] text-rose-700 dark:text-rose-300">Pentru</div>
            <div className="text-center">
              <div className="pixel-character-stage">
                <div className="pixel-heart-rays" aria-hidden="true">
                  {Array.from({ length: 12 }, (_, index) => <span key={index}>♥</span>)}
                </div>
                <Image
                  src="/images/maria-pixel-character.png"
                  alt={`Personaj pixel-art creat pentru ${gift.recipient}`}
                  width={160}
                  height={389}
                  priority
                  className="pixel-character h-52 w-auto [image-rendering:pixelated] sm:h-60"
                />
              </div>
              <div className="mt-2 font-serif text-5xl font-semibold text-rose-950 dark:text-white sm:text-6xl">{gift.recipient}</div>
              <p className="mx-auto mt-4 max-w-xs leading-7 text-zinc-600 dark:text-zinc-300">{gift.subtitle}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400"><span>O amintire digitală</span><span>♥</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
