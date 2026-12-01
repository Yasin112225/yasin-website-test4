import { useI18n } from '../i18n.jsx'
import { Section } from './ui.jsx'

export default function EcosystemStrip() {
  const { t } = useI18n()

  return (
    <Section id="ecosystem-strip" className="border-y border-white/10 bg-ink-900/40">
      <div className="shell">
        <div className="flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:gap-10">
          <span className="shrink-0 text-[10px] uppercase tracking-[0.28em] text-mute">
            {t.strip.label}
          </span>
          <ul className="grid flex-1 grid-cols-2 gap-y-4 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between">
            {t.strip.items.map((item, i) => (
              <li key={item} className="group flex items-center gap-4 lg:gap-6">
                {i !== 0 && (
                  <span className="hidden h-3 w-px bg-white/15 lg:block" aria-hidden="true" />
                )}
                <span className="text-[12.5px] font-medium tracking-[0.18em] text-dim uppercase transition-colors duration-300 group-hover:text-paper">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <span className="hidden shrink-0 text-[10px] uppercase tracking-[0.24em] text-mute lg:block">
            YASIN
          </span>
        </div>
      </div>
    </Section>
  )
}
