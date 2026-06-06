'use client';

import { motion } from 'framer-motion';
import { navItems } from '@/data/portfolio';

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-40 border-b border-white/10 bg-ink/78 backdrop-blur-xl"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <a href="#top" className="group flex items-center gap-2 font-mono text-sm font-bold text-[#fffbea]">
          <span className="grid h-7 w-7 place-items-center border-2 border-bevel bg-panel text-phosphor shadow-pixel">
            K
          </span>
          <span>KashyapOS</span>
          <span className="hidden text-phosphor group-focus-visible:inline sm:inline">_</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-none px-3 py-2 font-mono text-xs text-slate-300 transition hover:bg-white/8 hover:text-white focus-visible:bg-white/10"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="retro-button px-3 py-2 font-mono text-xs font-bold text-phosphor sm:px-4"
        >
          Hire.exe
        </a>
      </nav>
    </motion.header>
  );
}
