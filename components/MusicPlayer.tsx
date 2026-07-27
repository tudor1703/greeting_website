"use client";

import { Pause, Play, Volume2 } from "lucide-react";
import { useRef, useState } from "react";
import type { Gift } from "./types";

export function MusicPlayer({ music }: { music: Gift["music"] }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.volume = 0.28;
      if (audio.paused) { await audio.play(); setPlaying(true); } else { audio.pause(); setPlaying(false); }
    } catch { setError(true); }
  };

  return (
    <div className="fixed bottom-5 left-5 z-30 flex max-w-[calc(100vw-2.5rem)] items-center gap-3 rounded-full border border-white/60 bg-white/75 p-2 pr-5 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/70">
      <audio ref={audioRef} src={music.src} onEnded={() => setPlaying(false)} onError={() => setError(true)} preload="none" />
      <button onClick={toggle} aria-label={playing ? "Pauză" : "Redă muzica"} className="grid h-11 w-11 place-items-center rounded-full bg-rose-800 text-white transition hover:scale-105">
        {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
      </button>
      <div className="min-w-0">
        <div className="truncate text-sm font-semibold text-zinc-800 dark:text-zinc-100">{music.title}</div>
        <div className="flex items-center gap-1 truncate text-xs text-zinc-500 dark:text-zinc-400"><Volume2 className="h-3 w-3" /> {error ? "Adaugă fișierul MP3" : music.artist}</div>
      </div>
    </div>
  );
}
