import { useI18n } from '../i18n.jsx'
import { Arrow } from './ui.jsx'

export default function Footer() {
  const { t } = useI18n()
  const f = t.footer
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950 pt-16 sm:pt-20">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5" aria-label="YASIN — home">
              <span className="grid h-7 w-7 place-items-center rounded-full border border-white/25">
                <span className="h-2 w-2 rounded-full bg-paper" />
              </span>
              <span className="font-display text-[15px] font-medium tracking-[0.32em] text-paper">
                YASIN
              </span>
            </a>
            <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-dim">{f.desc}</p>
            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-mute">{f.location}</p>
            <a
              href={`mailto:${t.contact.email}`}
              className="group mt-6 inline-flex items-center gap-3 text-[13px] text-paper/85 transition-colors hover:text-paper"
            >
              {t.contact.email}
              <Arrow className="transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:gap-6">
            {f.columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[9.5px] uppercase tracking-[0.24em] text-mute">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[13px] text-dim transition-colors duration-300 hover:text-paper"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-mute">
            © {year} YASIN. {f.rights}
          </p>
          <ul className="flex items-center gap-5">
            {f.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-[11px] text-dim transition-colors duration-300 hover:text-paper"
                  aria-label={item.label}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#home" className="text-[11px] text-mute transition-colors duration-300 hover:text-paper">
            ↑ {t.nav.links[0].label}
          </a>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="relative select-none overflow-hidden" aria-hidden="true">
        <div className="pointer-events-none text-sheen-soft whitespace-nowrap text-center font-display font-medium leading-[0.78] tracking-[-0.05em] opacity-[0.22] [font-size:clamp(5rem,20.5vw,17rem)]">
          YASIN
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>
    </footer>
  )
}
