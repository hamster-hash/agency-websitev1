import { CASE_STUDIES } from '@/lib/content'

// Infinite marquee (the original ticker idea), now carrying real
// client names and the promises. Pure CSS; pauses on hover; static
// for reduced-motion visitors.
const ITEMS = [
  ...CASE_STUDIES.map((c) => ({ text: c.client.split(',')[0], kind: 'client' })),
  { text: 'Live in 14 days or setup fee back', kind: 'fact' },
  { text: 'You keep your phone number', kind: 'fact' },
  { text: 'You own your data', kind: 'fact' },
]

function Row({ hidden }) {
  return (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {ITEMS.map((it, i) => (
        <li key={i} className={it.kind}>{it.text}</li>
      ))}
    </ul>
  )
}

export default function ClientsStrip() {
  return (
    <div className="clients-strip">
      <p className="label wrap">Businesses I’ve built for</p>
      <div className="marquee">
        <div className="marquee-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  )
}
