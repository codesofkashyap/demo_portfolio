export function SkillChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center border border-slate-500/50 bg-slate-950/50 px-2.5 py-1.5 font-mono text-[0.72rem] leading-none text-slate-100 shadow-[2px_2px_0_rgba(0,0,0,.28)] sm:text-xs">
      {label}
    </span>
  );
}
