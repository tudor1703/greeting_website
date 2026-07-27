"use client";

import type { CSSProperties } from "react";
import type { Gift } from "./types";
import { BackgroundHearts } from "./BackgroundHearts";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Story } from "./Story";
import { Gallery } from "./Gallery";
import { Reasons } from "./Reasons";
import { Letter } from "./Letter";
import { Countdown } from "./Countdown";
import { ShareCard } from "./ShareCard";
import { FinalSurprise } from "./FinalSurprise";
import { MusicPlayer } from "./MusicPlayer";
import { Loader } from "./Loader";

export function RomanticGift({ gift }: { gift: Gift }) {
  const vars = { "--accent": gift.theme.accent, "--accent-soft": gift.theme.accentSoft, "--cream": gift.theme.cream, "--wine": gift.theme.wine } as CSSProperties;
  return (
    <main style={vars} className="min-h-screen overflow-hidden">
      <Loader /><BackgroundHearts /><Header recipient={gift.recipient} /><Hero gift={gift} /><Story timeline={gift.timeline} /><Gallery photos={gift.photos} /><Reasons reasons={gift.reasons} /><Letter text={gift.letter} /><Countdown start={gift.relationshipStart} /><ShareCard recipient={gift.recipient} /><FinalSurprise message={gift.finalMessage} recipient={gift.recipient} />
      <footer className="px-5 pb-32 pt-10 text-center text-sm text-zinc-500 dark:text-zinc-400"><p>{gift.footerMessage}</p><p className="mt-2 font-serif text-lg text-rose-800 dark:text-rose-200">{gift.sender} ♥ {gift.recipient}</p></footer>
      <MusicPlayer music={gift.music} />
    </main>
  );
}
