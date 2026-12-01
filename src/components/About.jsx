import { useI18n } from '../i18n.jsx'
import { Eyebrow, Reveal, Section } from './ui.jsx'

export default function About() {
  const { t } = useI18n()
  const a = t.about

  return (
    <Section id="about" className="py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>{a.label}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-7 font-display text-[clamp(1.65rem,3.4vw,2.85rem)] font-light leading-[1.28] tracking-tight text-paper">
                {a.statement}
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-2xl text-[15px] leading-[1.8] text-dim">{a.body}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-16">
            <div className="border-t border-white/10">
              {a.items.map((item, i) => (
                <Reveal
                  key={item.term}
                  delay={80 + i * 70}
                  className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4"
                >
                  <span className="text-[10.5px] uppercase tracking-[0.2em] text-mute">
                    {item.term}
                  </span>
                  <span className="text-end text-[13px] text-paper/90">{item.value}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
