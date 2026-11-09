import GlassCard from '../ui/GlassCard'

const PLACEHOLDERS = [
  { alt: 'Pineapple field rows at sunrise',       emoji: '🌄', ratio: '4/3' },
  { alt: 'Worker harvesting pineapple by hand',   emoji: '👨‍🌾', ratio: '3/4' },
  { alt: 'Freshly harvested MD2 pineapples',      emoji: '🍍', ratio: '1/1' },
  { alt: 'Packing facility — grading and sorting',emoji: '📦', ratio: '4/3' },
  { alt: 'Pineapple close-up — golden texture',   emoji: '✨', ratio: '3/4' },
  { alt: 'Refrigerated delivery truck on route',  emoji: '🚛', ratio: '1/1' },
]

export default function GallerySection() {
  return (
    <section id="gallery" className="section-spacing">
      <div className="max-content">
        <h2 className="mb-3">Gallery</h2>
        <p className="text-ink/50 text-sm mb-10">
          Real plantation photos coming soon.{' '}
          <span className="text-sun font-medium">[Confirm with Globura]</span>
        </p>

        {/* Masonry-style column layout */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {PLACEHOLDERS.map((p, i) => (
            <GlassCard
              key={i}
              className="break-inside-avoid cursor-pointer hover:scale-[1.03] transition-transform duration-300"
              style={{ aspectRatio: p.ratio }}
            >
              <div className="h-full min-h-[140px] flex flex-col items-center justify-center gap-3">
                <span className="text-6xl" aria-hidden="true">{p.emoji}</span>
                <span className="text-xs text-ink/50 text-center px-2">{p.alt}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}

