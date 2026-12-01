import { useI18n } from '../i18n.jsx'
import { Arrow, Reveal, Section, SectionHead } from './ui.jsx'

const spans = [
  'md:col-span-4 min-h-[380px] md:min-h-[440px]',
  'md:col-span-2 min-h-[380px] md:min-h-[440px]',
  'md:col-span-2 min-h-[340px]',
  'md:col-span-4 min-h-[340px]',
]

function EcosystemCard({ card, explore, index, className = '' }) {
  return (
    <Reveal
      as="article"
      delay={index * 90}
      className={`group relative isolate flex flex-col overflow-hidden rounded-[26px] border border-white/10 bg-ink-850 ${className}`}
    >
      <img
        src={card.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full scale-[1.02] object-cover opacity-55 grayscale transition-all duration-[900ms] ease-smooth group-hover:scale-[1.06] group-hover:opacity-75"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 rounded-[26px] ring-1 ring-inset ring-white/5 transition-colors duration-700 group-hover:ring-white/15"
        aria-hidden="true"
      />

      <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[9.5px] uppercase tracking-[0.22em] text-paper/80 backdrop-blur-sm">
            {card.tag}
          </span>
          <span className="font-display text-[11px] tracking-[0.2em] text-white/35">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="mt-24">
          <h3 className="font-display text-[clamp(1.25rem,2vw,1.7rem)] leading-tight tracking-tight text-paper">
            {card.title}
          </h3>
          <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-dim">{card.desc}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.18em] text-paper/85">
            {explore}
            <Arrow className="transition-transform duration-500 ease-smooth group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </span>
        </div>
      </div>

      <a href="#projects" className="absolute inset-0 z-10" aria-label={`${card.title} — ${explore}`}>
        <span className="sr-only">{card.title}</span>
      </a>
    </Reveal>
  )
}

export default function Ecosystem() {
  const { t } = useI18n()
  const e = t.ecosystem

  return (
    <Section id="ecosystem" className="py-24 md:py-32">
      <div className="shell">
        <SectionHead
          label={e.label}
          title={e.title}
          desc={e.desc}
          aside={
            <Reveal delay={180} className="hidden shrink-0 lg:block">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/12 text-paper/60">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1" />
                  <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1" />
                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke="currentColor" strokeWidth="1" />
                </svg>
              </span>
            </Reveal>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6">
          {e.cards.map((card, i) => (
            <EcosystemCard
              key={card.id}
              card={card}
              index={i}
              explore={e.explore}
              className={spans[i]}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
