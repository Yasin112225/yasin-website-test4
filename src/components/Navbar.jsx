import { useEffect, useState } from 'react'
import { useI18n } from '../i18n.jsx'

export default function Navbar() {
  const { t, lang, toggleLang } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
        <div
          className={`shell rounded-full border transition-all duration-500 ease-smooth ${
            scrolled
              ? 'border-white/12 bg-ink-950/80 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
              : 'border-white/8 bg-white/[0.02] backdrop-blur-md'
          }`}
        >
          <div className="flex h-14 items-center justify-between gap-4 px-4 sm:h-16 sm:px-5">
            <a
              href="#home"
              className="group flex items-center gap-2.5"
              aria-label="YASIN — home"
              onClick={() => setOpen(false)}
            >
              <span className="relative grid h-7 w-7 place-items-center">
                <span className="absolute inset-0 rounded-full border border-white/25 transition-colors duration-500 group-hover:border-white/60" />
                <span className="h-2 w-2 rounded-full bg-paper transition-transform duration-500 group-hover:scale-125" />
              </span>
              <span className="font-display text-[15px] font-medium tracking-[0.32em] text-paper">
                YASIN
              </span>
            </a>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {t.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-[12.5px] text-dim transition-colors duration-300 hover:bg-white/[0.05] hover:text-paper"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLang}
                className="hidden rounded-full border border-white/12 px-3 py-1.5 text-[11px] font-medium text-dim transition-colors duration-300 hover:border-white/30 hover:text-paper sm:block"
                aria-label={lang === 'en' ? 'Switch to Persian' : 'Switch to English'}
              >
                {lang === 'en' ? 'FA' : 'EN'}
              </button>
              <a href="#contact" className="btn btn-light hidden !px-4 !py-2 !text-[12px] sm:inline-flex">
                {t.nav.cta}
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/12 text-paper lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? t.nav.close : t.nav.menu}
              >
                <span className="relative block h-3 w-4">
                  <span
                    className={`absolute left-0 h-px w-full bg-current transition-all duration-300 ${
                      open ? 'top-1.5 rotate-45' : 'top-0'
                    }`}
                  />
                  <span
                    className={`absolute left-0 h-px w-full bg-current transition-all duration-300 ${
                      open ? 'top-1.5 -rotate-45' : 'top-3'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-ink-950/97 backdrop-blur-xl transition-all duration-500 ease-smooth lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <nav className="flex flex-col" aria-label="Mobile">
            {t.nav.links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-baseline justify-between border-b border-white/10 py-4 transition-all duration-500 ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                }`}
                style={{ transitionDelay: `${80 + i * 45}ms` }}
              >
                <span className="display-md text-paper">{link.label}</span>
                <span className="text-[10px] tracking-[0.2em] text-mute">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={toggleLang}
              className="btn btn-ghost w-full"
              aria-label={lang === 'en' ? 'Switch to Persian' : 'Switch to English'}
            >
              {lang === 'en' ? 'نمایش نسخه‌ی فارسی' : 'Switch to English'}
            </button>
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-light w-full">
              {t.nav.cta}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
