import { PARTNER_NAMES } from '../../content/site'

const GROUP =
  'w-max flex items-center' // shared horizontal group inside the moving track

/* Client logo strip (text wordmarks until real logos land). The track holds
   the same group twice for a seamless -50% loop; the second copy is
   decorative (aria-hidden) and reduced motion parks the track entirely. */
export default function LogosMarqueeSection() {
  const group = (hidden) => (
    <div className={GROUP} style={{ gap: 'clamp(40px, 6vw, 80px)' }} aria-hidden={hidden || undefined}>
      {PARTNER_NAMES.map((name) => (
        <span key={`${hidden}-${name}`} className="wordmark">
          {name}
        </span>
      ))}
    </div>
  )

  return (
    <section aria-label="Partners and customers" style={{ paddingBlock: 'clamp(28px, 4vw, 44px)' }}>
      <div className="container-width center" style={{ marginBottom: 26 }}>
        <span className="eyebrow">
          Trusted across the island and abroad
        </span>
      </div>
      <div className="container-width">
        <div className="marquee">
          <div className="marquee-track">
            {group()}
            {group(true)}
          </div>
        </div>
      </div>
    </section>
  )
}