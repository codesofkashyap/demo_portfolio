import type { ReactNode } from 'react';

type RetroWindowProps = {
  title: string;
  children: ReactNode;
  className?: string;
  titleBarClassName?: string;
};

export function RetroWindow({
  title,
  children,
  className = '',
  titleBarClassName = ''
}: RetroWindowProps) {
  return (
    <article className={`pixel-border overflow-hidden bg-panel/92 backdrop-blur ${className}`}>
      <div
        className={`flex items-center justify-between border-b-2 border-bevel bg-gradient-to-r from-electric/90 via-cyan-500/70 to-phosphor/70 px-3 py-2 text-ink ${titleBarClassName}`}
      >
        <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] sm:text-sm">{title}</h3>
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 border border-ink/70 bg-amber shadow-[1px_1px_0_rgba(0,0,0,.35)]" />
          <span className="h-3 w-3 border border-ink/70 bg-phosphor shadow-[1px_1px_0_rgba(0,0,0,.35)]" />
          <span className="h-3 w-3 border border-ink/70 bg-rose-400 shadow-[1px_1px_0_rgba(0,0,0,.35)]" />
        </div>
      </div>
      <div className="relative p-4 sm:p-6">{children}</div>
    </article>
  );
}
