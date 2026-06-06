type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-5 sm:mb-8">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-phosphor">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-[#fffbea] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
