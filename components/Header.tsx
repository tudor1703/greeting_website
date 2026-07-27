"use client";

import { Heart, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Header({ recipient }: { recipient: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/50 bg-white/65 px-5 py-3 shadow-lg shadow-rose-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/55">
        <a href="#top" className="flex items-center gap-2 font-serif text-xl font-semibold text-rose-900 dark:text-rose-100">
          <Heart className="h-4 w-4 fill-current" /> Pentru {recipient}
        </a>
        <nav className="hidden gap-6 text-sm text-zinc-600 dark:text-zinc-300 md:flex">
          <a href="#story" className="hover:text-rose-700">Povestea</a>
          <a href="#gallery" className="hover:text-rose-700">Galeria</a>
          <a href="#letter" className="hover:text-rose-700">Scrisoarea</a>
        </nav>
        <button
          aria-label="Schimbă tema"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="rounded-full border border-rose-100 bg-white/80 p-2.5 text-rose-800 transition hover:scale-105 dark:border-white/10 dark:bg-white/5 dark:text-rose-100"
        >
          {mounted && resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
