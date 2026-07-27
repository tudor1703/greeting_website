"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

export function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const id = window.setTimeout(() => setVisible(false), 1150); return () => window.clearTimeout(id); }, []);
  return <AnimatePresence>{visible && <motion.div exit={{ opacity: 0 }} transition={{ duration: .55 }} className="fixed inset-0 z-[100] grid place-items-center bg-[#fff7ed] dark:bg-[#170b12]"><motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="text-center text-rose-800 dark:text-rose-200"><Heart className="mx-auto h-14 w-14 fill-current" /><p className="mt-5 font-serif text-2xl">Pregătim surpriza...</p></motion.div></motion.div>}</AnimatePresence>;
}
