'use client';

import { motion } from 'framer-motion';
import { experience } from '@/data/portfolio';
import { RetroWindow } from './RetroWindow';

export function ExperienceTimeline() {
  return (
    <div className="space-y-5">
      {experience.map((item, index) => (
        <motion.div
          key={`${item.role}-${item.company}`}
          initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
        >
          <RetroWindow title={`log_0${index + 1}.sys`}>
            <div className="grid gap-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-phosphor">{item.period}</p>
                <h3 className="mt-2 text-xl font-black leading-tight text-[#fffbea]">{item.role}</h3>
                <p className="mt-1 font-mono text-sm text-electric">{item.company}</p>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-slate-200 sm:text-base">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="grid grid-cols-[auto_1fr] gap-3">
                    <span className="mt-2 h-2 w-2 bg-phosphor shadow-[0_0_12px_rgba(113,247,198,.7)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RetroWindow>
        </motion.div>
      ))}
    </div>
  );
}
