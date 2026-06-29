export default function SectionHeading({ index, title, subtitle }) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs text-[var(--accent)] tracking-[0.2em]">{index}</span>
        <span className="h-px flex-1 max-w-[60px] bg-[var(--hairline)]" />
      </div>
      <h2 className="text-3xl md:text-5xl font-semibold text-[var(--text)]">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-[var(--text-dim)] max-w-2xl text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
