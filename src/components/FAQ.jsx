import { useState } from 'react'
import { useI18n } from '../i18n.jsx'
import { Eyebrow, Reveal, Section } from './ui.jsx'

export default function FAQ() {
  const { t } = useI18n()
  const f = t.faq
  const [open, setOpen] = useState(0)

  return (
    <Section id="faq" className="py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow>{f.label}</Eyebrow>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="display-lg mt-6 text-paper">
                  {f.title.map((line, i) => (
                    <span key={line} className={i > 0 ? 'block text-dim' : 'block'}>
                      {line}
                    </span>
                  ))}
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-6 max-w-sm text-[13.5px] leading-relaxed text-dim">{f.desc}</p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-white/10">
              {f.items.map((item, i) => {
                const isOpen = open === i
                return (
                  <Reveal key={item.q} delay={i * 50} className="border-b border-white/10">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-trigger-${i}`}
                        className="group flex w-full items-start justify-between gap-6 py-6 text-start transition-colors duration-300"
                      >
                        <span
                          className={`flex gap-4 text-[15px] leading-snug transition-colors duration-300 sm:text-[16.5px] ${
                            isOpen ? 'text-paper' : 'text-paper/75 group-hover:text-paper'
                          }`}
                        >
                          <span className="mt-0.5 hidden font-display text-[10.5px] tracking-[0.2em] text-mute sm:block">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          {item.q}
                        </span>
                        <span
                          className={`relative mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                            isOpen
                              ? 'rotate-45 border-white/40 bg-white/10 text-paper'
                              : 'border-white/12 text-dim group-hover:border-white/30'
                          }`}
                          aria-hidden="true"
                        >
                          <span className="absolute h-[9px] w-px bg-current" />
                          <span className="absolute h-px w-[9px] bg-current" />
                        </span>
                      </button>
                    </h3>
                    <div
                      className="faq-panel"
                      data-open={isOpen}
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${i}`}
                    >
                      <div>
                        <p className="max-w-2xl pb-6 ps-0 text-[13.5px] leading-[1.8] text-dim sm:ps-9">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
