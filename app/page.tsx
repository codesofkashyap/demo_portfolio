'use client';

import { motion } from 'framer-motion';
import { ByteAssistant } from '@/components/ByteAssistant';
import { ContactCard } from '@/components/ContactCard';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { Navbar } from '@/components/Navbar';
import { RetroWindow } from '@/components/RetroWindow';
import { SectionHeader } from '@/components/SectionHeader';
import { SkillsArchive } from '@/components/SkillsArchive';
import { links } from '@/data/portfolio';

const heroButtons = [
  { label: 'Resume', href: links.resume },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'GitHub', href: links.github },
  { label: 'Email', href: links.email }
];

const reveal = {
  initial: { opacity: 0, y: 26, filter: 'blur(10px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, margin: '-90px' },
  transition: { duration: 0.62, ease: 'easeOut' }
} as const;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative z-10 mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 lg:px-8">
        <section id="top" className="grid min-h-[calc(100svh-5rem)] items-center py-10 sm:py-16">
          <div className="grid gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[0.32em] text-phosphor">
                booting KashyapOS v1.0
              </p>
              <h1 className="crt-text mt-4 text-balance font-display text-5xl font-black leading-[0.92] tracking-[-0.06em] text-[#fffbea] sm:text-7xl lg:text-8xl">
                Kashyap Patel
              </h1>
              <p className="mt-5 max-w-3xl text-2xl font-bold leading-tight text-slate-100 sm:text-3xl">
                Software Engineer building AI-powered product experiences.
              </p>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
                I work across LLMs, real-time UX, backend systems, and full-stack products to
                turn ideas into reliable software that real users can depend on.
              </p>
              <p className="mt-5 inline-flex max-w-full border border-phosphor/50 bg-phosphor/10 px-3 py-2 font-mono text-xs leading-5 text-phosphor sm:text-sm">
                MS Computer Science, Arizona State University · GPA 4.0 · Open to Software
                Engineering roles.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                {heroButtons.map((button) => (
                  <a
                    key={button.label}
                    href={button.href}
                    className="retro-button px-4 py-3 text-center font-mono text-sm font-bold text-[#fffbea]"
                  >
                    {button.label}
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}
              className="relative"
            >
              <RetroWindow title="status.monitor" className="shadow-glow">
                <div className="noise" aria-hidden="true" />
                <div className="relative space-y-4 font-mono text-sm">
                  <div className="flex items-center justify-between border border-slate-600 bg-ink/70 p-3">
                    <span className="text-slate-300">role_target</span>
                    <span className="text-phosphor">software_engineer</span>
                  </div>
                  <div className="flex items-center justify-between border border-slate-600 bg-ink/70 p-3">
                    <span className="text-slate-300">systems</span>
                    <span className="text-electric">ai + backend + ux</span>
                  </div>
                  <div className="border border-slate-600 bg-ink/70 p-3">
                    <p className="text-slate-300">current_process</p>
                    <p className="mt-2 text-lg font-bold text-[#fffbea]">
                      Shipping thoughtful product software with reliable engineering.
                    </p>
                  </div>
                  <div className="h-3 border border-slate-600 bg-slate-950">
                    <div className="h-full w-[86%] bg-gradient-to-r from-electric to-phosphor" />
                  </div>
                  <p className="text-xs text-slate-400">
                    recruiter_signal.exe <span className="text-phosphor">ready</span>
                    <span className="ml-1 inline-block h-3 w-2 bg-phosphor align-middle animate-blink" />
                  </p>
                </div>
              </RetroWindow>
            </motion.div>
          </div>
        </section>

        <motion.section id="about" className="scroll-mt-24 py-10 sm:py-16" {...reveal}>
          <SectionHeader eyebrow="About.txt" title="A concise system note" />
          <RetroWindow title="About.txt">
            <p className="max-w-4xl text-base leading-8 text-slate-200 sm:text-xl">
              I&apos;m a software engineer with an MS in Computer Science from Arizona State
              University and experience shipping full-stack production software end-to-end. My
              work sits at the intersection of AI, product thinking, and reliable engineering:
              LLM-powered features, real-time interfaces, backend systems, APIs, and user-facing
              experiences that feel fast, useful, and dependable.
            </p>
          </RetroWindow>
        </motion.section>

        <motion.section id="experience" className="scroll-mt-24 py-10 sm:py-16" {...reveal}>
          <SectionHeader
            eyebrow="Experience.log"
            title="Production traces"
            description="A terminal-style timeline of roles, reliability wins, teaching impact, and hands-on engineering work."
          />
          <ExperienceTimeline />
        </motion.section>

        <motion.section id="skills" className="scroll-mt-24 py-10 sm:py-16" {...reveal}>
          <SectionHeader
            eyebrow="Skills.archive"
            title="Capability library"
            description="Featured strengths up front, with the complete skill archive organized into expandable categories."
          />
          <SkillsArchive />
        </motion.section>

        <motion.section id="resume" className="scroll-mt-24 py-10 sm:py-16" {...reveal}>
          <SectionHeader eyebrow="Resume.pdf" title="Recruiter packet" />
          <RetroWindow title="Resume.pdf">
            <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="font-mono text-sm text-phosphor">/public/resume.pdf</p>
                <p className="mt-2 text-slate-300">
                  Place the latest PDF resume in the public folder and this button will download or
                  open it from the static build.
                </p>
              </div>
              <a href={links.resume} className="retro-button px-5 py-3 text-center font-mono text-sm font-bold text-[#fffbea]">
                Open Resume
              </a>
            </div>
          </RetroWindow>
        </motion.section>

        <motion.section id="contact" className="scroll-mt-24 py-10 sm:py-16" {...reveal}>
          <ContactCard />
        </motion.section>
      </main>
      <ByteAssistant />
    </>
  );
}
