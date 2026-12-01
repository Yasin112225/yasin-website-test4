import { useI18n } from '../i18n.jsx'
import { Reveal, Section } from './ui.jsx'

export default function Approach() {
  const { t } = useI18n()
  const a = t.approach

  return (
    <Section id="approach" className="border-t border-white/10 bg-ink-900/60 py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <span className="text-[10px] uppercase tracking-[0.28em] text-mute">{a.label}</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display-lg mt-5 text-paper">
                {a.title.map((line, i) => (
                  <span key={line} className={i > 0 ? 'block text-dim' : 'block'}>
                    {line}
                  </span>
                ))}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-dim md:text-end">{a.desc}</p>
          </Reveal>
        </div>

        <ol className="mt-14 border-t border-white/10">
          {a.stages.map((stage, i) => (
            <Reveal
              as="li"
              key={stage.n}
              delay={i * 60}
              className="group relative border-b border-white/10"
            >
              <div className="grid grid-cols-[auto_1fr] items-baseline gap-5 py-7 transition-colors duration-500 sm:grid-cols-[100px_1fr_320px] sm:gap-8 sm:py-9">
                <span className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light leading-none tabular-nums text-mute transition-colors duration-500 group-hover:text-paper">
                  {stage.n}
                </span>
                <h3 className="font-display text-[clamp(1.35rem,2.6vw,2.05rem)] tracking-tight text-paper/85 transition-all duration-500 ease-smooth group-hover:translate-x-1 group-hover:text-paper rtl:group-hover:-translate-x-1">
                  {stage.title}
                </h3>
                <p className="col-span-2 text-[13px] leading-relaxed text-dim sm:col-span-1 sm:pt-1 sm:text-end">
                  {stage.desc}
                </p>
              </div>
              <span
                className="pointer-events-none absolute inset-y-0 start-0 w-px origin-top scale-y-0 bg-white/25 transition-transform duration-700 ease-smooth group-hover:scale-y-100"
                aria-hidden="true"
              />
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}
