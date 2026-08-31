import { useLocation } from 'react-router-dom'

const SHEETS = [
  { match: /^\/$/, no: 'A-000', name: 'Cover Sheet' },
  { match: /^\/about/, no: 'A-001', name: 'Practice Info' },
  { match: /^\/work\/.+/, no: 'A-1XX', name: 'Project Detail' },
  { match: /^\/work/, no: 'A-100', name: 'Project Index' },
  { match: /^\/services/, no: 'A-150', name: 'Services & Process' },
  { match: /^\/contact/, no: 'A-300', name: 'Contact & Site Plan' },
]

export default function TitleBlock({ dark }) {
  const { pathname } = useLocation()
  const sheet = SHEETS.find((s) => s.match.test(pathname)) || SHEETS[0]
  const border = dark ? 'hairline-dark' : 'hairline'
  const text = dark ? 'text-paper' : 'text-ink'
  const sub = dark ? 'text-paper/50' : 'text-ink/50'

  return (
    <div
      className={`pointer-events-none fixed bottom-0 right-0 z-40 hidden border-l border-t ${border} px-4 py-3 font-mono text-[10px] uppercase tracking-widest2 backdrop-blur-sm sm:block ${text}`}
      style={{ background: dark ? 'rgba(24,23,18,0.35)' : 'rgba(237,232,221,0.4)' }}
      aria-hidden="true"
    >
      <div className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1">
        <span className={sub}>Project</span>
        <span>Anand Atelier</span>
        <span className={sub}>Sheet</span>
        <span className="text-signal">{sheet.no}</span>
        <span className={sub}>Title</span>
        <span>{sheet.name}</span>
        <span className={sub}>Scale</span>
        <span>NTS</span>
      </div>
    </div>
  )
}
