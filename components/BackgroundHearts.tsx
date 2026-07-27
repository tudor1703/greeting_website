"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 17 + 7) % 100}%`,
  delay: (i % 7) * 0.8,
  duration: 12 + (i % 5) * 2,
  size: 8 + (i % 4) * 3,
}));

export function BackgroundHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(249,168,212,.24),transparent_32%),radial-gradient(circle_at_85%_30%,rgba(190,24,93,.12),transparent_28%),linear-gradient(180deg,#fffaf7_0%,#fff7ed_48%,#fff1f2_100%)] dark:bg-[radial-gradient(circle_at_20%_10%,rgba(190,24,93,.18),transparent_32%),radial-gradient(circle_at_85%_30%,rgba(112,26,61,.2),transparent_28%),linear-gradient(180deg,#170b12_0%,#241018_50%,#140b10_100%)]" />
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute bottom-[-30px] text-rose-300/30 dark:text-rose-300/15"
          style={{ left: p.left, fontSize: p.size }}
          initial={{ y: 0, opacity: 0, rotate: 0 }}
          animate={{ y: "-115vh", opacity: [0, 0.55, 0.35, 0], rotate: 160 }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}
