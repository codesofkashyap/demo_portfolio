import { links } from '@/data/portfolio';
import { RetroWindow } from './RetroWindow';

export function ContactCard() {
  return (
    <RetroWindow title="Contact.card">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-phosphor">network request ready</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#fffbea] sm:text-5xl">
            Let&apos;s build something useful.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            I&apos;m open to software engineering roles where I can work on AI-powered products,
            full-stack systems, backend infrastructure, and thoughtful user experiences.
          </p>
        </div>
        <div className="space-y-3 font-mono text-sm">
          <a
            href={links.email}
            className="retro-button block px-4 py-4 text-center font-bold text-phosphor"
            aria-label={`Email Kashyap at ${links.emailLabel}`}
          >
            Email: {links.emailLabel}
          </a>
          <a href={links.linkedin} className="block border border-slate-500/70 bg-slate-950/60 px-4 py-3 text-slate-100">
            LinkedIn: {links.linkedinLabel}
          </a>
          <a href={links.github} className="block border border-slate-500/70 bg-slate-950/60 px-4 py-3 text-slate-100">
            GitHub: {links.githubLabel}
          </a>
          <a href={links.resume} className="block border border-slate-500/70 bg-slate-950/60 px-4 py-3 text-slate-100">
            Resume: /resume.pdf
          </a>
        </div>
      </div>
    </RetroWindow>
  );
}
