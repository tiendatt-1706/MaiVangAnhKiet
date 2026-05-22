export default function Badge({ children, tone = 'gold', className = '' }) {
  const tones = {
    gold: 'border-line bg-[#e9e2d2] text-muted',
    green: 'border-leaf/20 bg-leaf/10 text-leaf',
    light: 'border-white/40 bg-white/80 text-wood',
  }

  return (
    <span
      className={[
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-normal',
        tones[tone],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}
