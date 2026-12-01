import { useI18n } from '../i18n.jsx'
import { Eyebrow, Reveal, Section } from './ui.jsx'

export default function Capabilities() {
  const { t } = useI18n()
  const c = t.capabilities

  return (
    <Section id="capabilities" className="border-t border-white/10 bg-ink-900/60 py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow>{c.label}</Eyebrow>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="display-lg mt-6 text-paper">
                  {c.title.map((line, i) => (
                    <span key={line} className={i > 0 ? 'block text-dim' : 'block'}>
                      {line}
                    </span>
                  ))}
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-6 max-w-md text-[15px] leading-relaxed text-dim">{c.desc}</p>
              </Reveal>

              <Reveal delay={200}>
                <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 bg-ink-850 p-6">
                  <div
                    className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.14),transparent_70%)] blur-xl"
                    aria-hidden="true"
                  />
                  <p className="font-display text-[15px] tracking-tight text-paper">
                    {c.asideTitle}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-dim">{c.asideBody}</p>
                  <div className="mt-6 flex gap-1.5" aria-hidden="true">
                    {[0, 1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className="h-8 flex-1 rounded-sm border border-white/10 bg-gradient-to-b from-white/10 to-transparent"
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-white/10">
              {c.items.map((item, i) => (
                <Reveal
                  key={item.title}
                  delay={i * 80}
                  className="group relative border-b border-white/10 py-7 sm:py-8"
                >
                  <div className="flex items-start gap-5 sm:gap-8">
                    <span className="mt-1 font-display text-[11px] tracking-[0.2em] text-mute transition-colors duration-500 group-hover:text-paper">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[clamp(1.15rem,2vw,1.55rem)] tracking-tight text-paper/90 transition-colors duration-500 group-hover:text-paper">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-dim">
                        {item.desc}
                      </p>
                    </div>
                    <span
                      className="ms-auto mt-1 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-mute transition-all duration-500 group-hover:border-white/30 group-hover:text-paper sm:flex"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 rtl:-scale-x-100" fill="none">
                        <path d="M4 12 12 4M6 4h6v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
