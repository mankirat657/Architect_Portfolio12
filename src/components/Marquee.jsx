const ITEMS = [
  'Residential', 'Civic & Public', 'Adaptive Reuse', 'Workplace',
  'Site Studies', 'Material Research', 'Since 1998', 'New Delhi, India',
]

export default function Marquee() {
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div className="relative overflow-hidden border-y hairline bg-paperDim py-4">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span
            key={i}
            className="mx-6 flex shrink-0 items-center gap-6 font-mono text-[11px] uppercase tracking-widest2 text-ink/60"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          </span>
        ))}
      </div>
    </div>
  )
}
