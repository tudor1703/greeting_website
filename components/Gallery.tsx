"use client";

import Image from "next/image";
import { Download, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MotionSection } from "./MotionSection";
import type { Gift } from "./types";

export function Gallery({ photos }: { photos: Gift["photos"] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const downloadPhotos = () => alert("Înlocuiește imaginile demonstrative, apoi adaugă aici linkul către arhiva foto a clientului.");
  return (
    <MotionSection id="gallery" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="eyebrow">Momente păstrate</p><h2 className="section-title">Galeria noastră</h2></div>
          <button onClick={downloadPhotos} className="secondary-button"><Download className="h-4 w-4" /> Descarcă fotografiile</button>
        </div>
        <div className="grid auto-rows-[210px] grid-cols-2 gap-4 md:auto-rows-[260px] md:grid-cols-3">
          {photos.map((photo, index) => (
            <motion.button whileHover={{ y: -5 }} key={photo.src} onClick={() => setSelected(index)} className={`group relative overflow-hidden rounded-[2rem] shadow-xl shadow-rose-950/10 ${index === 0 || index === 5 ? "col-span-2 row-span-2 md:col-span-1" : ""}`}>
              <Image src={photo.src} alt={photo.alt} fill sizes={index === 0 || index === 5 ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 768px) 50vw, 33vw"} className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-950/70 via-transparent to-transparent opacity-70" />
              <span className="absolute bottom-4 left-4 right-4 text-left font-serif text-xl text-white">{photo.caption}</span>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selected !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-5 backdrop-blur-md" onClick={() => setSelected(null)}>
            <button aria-label="Închide" className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white"><X /></button>
            <motion.div initial={{ scale: .9 }} animate={{ scale: 1 }} exit={{ scale: .9 }} className="relative h-[75vh] w-full max-w-5xl overflow-hidden rounded-3xl" onClick={(e) => e.stopPropagation()}>
              <Image src={photos[selected].src} alt={photos[selected].alt} fill sizes="90vw" className="object-contain" priority />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionSection>
  );
}
