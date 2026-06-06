'use client';

import { motion } from 'framer-motion';
import { featuredSkills, skillCategories } from '@/data/portfolio';
import { RetroWindow } from './RetroWindow';
import { SkillChip } from './SkillChip';

export function SkillsArchive() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {featuredSkills.map((card, index) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: index * 0.05, ease: 'easeOut' }}
            className="pixel-border bg-slate-900/78 p-4 shadow-crt"
          >
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-electric">featured.sys</p>
            <h3 className="mt-2 text-lg font-black text-[#fffbea]">{card.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {card.skills.map((skill) => (
                <SkillChip key={`${card.title}-${skill}`} label={skill} />
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      <RetroWindow title="all_skills.library">
        <div className="grid gap-3 lg:grid-cols-2">
          {skillCategories.map((category, index) => (
            <motion.details
              key={category.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.2) }}
              className="group border border-slate-600/60 bg-ink/55 p-3 open:border-phosphor/70 open:bg-slate-950/80"
              open={index < 4}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-mono text-sm font-bold text-[#fffbea]">
                <span>{category.title}</span>
                <span className="border border-slate-500 px-2 py-0.5 text-xs text-phosphor group-open:bg-phosphor group-open:text-ink">
                  {category.skills.length} items
                </span>
              </summary>
              <div className="mt-3 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <SkillChip key={`${category.title}-${skill}`} label={skill} />
                ))}
              </div>
            </motion.details>
          ))}
        </div>
      </RetroWindow>
    </div>
  );
}
