import { useI18n } from '../i18n.jsx'
import { Arrow, Reveal, Section, SectionHead } from './ui.jsx'

const icons = {
  gear: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.9 1.9M16.6 16.6l1.9 1.9M18.5 5.5l-1.9 1.9M7.4 16.6l-1.9 1.9" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
      <path d="m4 12 8 4.5 8-4.5" />
      <path d="m4 16.5 8 4.5 8-4.5" />
    </>
  ),
  code: (
    <>
      <path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4" />
      <path d="m13.5 5-3 14" />
    </>
  ),
  browser: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 9h18M7 6.7h.01M10 6.7h.01" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19V5M4 19h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </>
  ),
  link: (
    <>
      <path d="M10.5 13.5a4 4 0 0 0 5.7 0l2-2a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M13.5 10.5a4 4 0 0 0-5.7 0l-2 2a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
}

export default function Solutions() {
  const { t } = useI18n()
  const s = t.solutions

  return (
    <Section id="solutions" className="py-24 md:py-32">
      <div className="shell">
        <SectionHead label={s.label} title={s.title} desc={s.desc} />

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((item, i) => (
            <Reveal
              as="article"
              key={item.title}
              delay={(i % 3) * 80}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-ink-900/70 p-6 transition-all duration-500 ease-smooth hover:border-white/20 hover:bg-ink-850"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08),transparent_70%)] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div>
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/12 bg-white/[0.03] text-paper/80 transition-colors duration-500 group-hover:border-white/25 group-hover:text-paper">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                    >
                      {icons[item.icon]}
                    </svg>
                  </span>
                  <span className="font-display text-[10.5px] tracking-[0.2em] text-mute">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[17px] tracking-tight text-paper">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-dim">{item.desc}</p>
              </div>
              <span className="mt-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-mute transition-colors duration-500 group-hover:text-paper">
                <span className="h-px w-6 bg-current opacity-50 transition-all duration-500 group-hover:w-9" aria-hidden="true" />
                {t.solutions.label}
                <Arrow className="opacity-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:opacity-100 rtl:group-hover:-translate-x-0.5" />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
