"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Star, Sun, Smile, Coffee, Music, Camera, Compass, Flower2 } from "lucide-react";
import { MotionSection } from "./MotionSection";

const icons = [Heart, Sparkles, Star, Sun, Smile, Coffee, Music, Camera, Compass, Flower2];

export function Reasons({ reasons }: { reasons: string[] }) {
  return (
    <MotionSection className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center"><p className="eyebrow">Doar câteva dintre ele</p><h2 className="section-title">10 motive pentru care te iubesc</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map((reason, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.article key={reason} whileHover={{ y: -8, scale: 1.01 }} className="glass-card min-h-52 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-800 dark:bg-rose-400/10 dark:text-rose-200"><Icon className="h-5 w-5" /></div>
                <div className="mt-8 text-xs font-bold tracking-[.2em] text-rose-500">{String(index + 1).padStart(2, "0")}</div>
                <p className="mt-3 leading-7 text-zinc-700 dark:text-zinc-200">{reason}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
