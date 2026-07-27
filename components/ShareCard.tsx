"use client";

import { QRCodeSVG } from "qrcode.react";
import { Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { MotionSection } from "./MotionSection";

export function ShareCard({ recipient }: { recipient: string }) {
  const [url, setUrl] = useState("https://your-romantic-gift.vercel.app");
  useEffect(() => setUrl(window.location.href), []);
  const share = async () => {
    if (navigator.share) await navigator.share({ title: `Pentru ${recipient}`, text: "Am pregătit o surpriză pentru tine.", url });
    else { await navigator.clipboard.writeText(url); alert("Link copiat!"); }
  };
  return (
    <MotionSection className="px-5 py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-10 rounded-[3rem] border border-white/60 bg-white/55 p-7 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5 md:grid-cols-[1fr_auto] md:p-12">
        <div><p className="eyebrow">Păstrează surpriza aproape</p><h2 className="font-serif text-4xl font-semibold text-rose-950 dark:text-white sm:text-5xl">Scanează, distribuie, retrăiește.</h2><p className="mt-4 max-w-xl leading-7 text-zinc-600 dark:text-zinc-300">Codul QR se actualizează automat cu adresa paginii după publicare.</p><button onClick={share} className="primary-button mt-7"><Share2 className="h-4 w-4" /> Distribuie surpriza</button></div>
        <div className="mx-auto rounded-[2rem] bg-white p-5 shadow-lg"><QRCodeSVG value={url} size={190} level="H" includeMargin /></div>
      </div>
    </MotionSection>
  );
}
