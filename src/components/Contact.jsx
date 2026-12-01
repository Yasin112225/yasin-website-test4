import { useI18n } from '../i18n.jsx'
import { Arrow, Reveal, Section } from './ui.jsx'

export default function Contact() {
  const { t } = useI18n()
  const c = t.contact

  return (
    <Section id="contact" className="grain relative overflow-hidden border-t border-white/10 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.07),transparent_70%)] blur-2xl" />
        <div className="absolute inset-0 grid-lines opacity-15" />
        <img
          src="/images/chrome-star.jpg"
          alt=""
          className="absolute -bottom-24 right-[-6%] w-[300px] rotate-[24deg] opacity-[0.28] mix-blend-screen sm:w-[420px]"
        />
        <img
          src="/images/chrome-star.jpg"
          alt=""
          className="absolute -top-16 left-[-4%] w-[200px] rotate-[190deg] opacity-[0.18] mix-blend-screen sm:w-[280px]"
        />
      </div>

      <div className="shell relative z-10">
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {c.label}
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-8 font-display text-[clamp(2.5rem,8vw,6.4rem)] font-light leading-[0.94] tracking-[-0.045em] text-paper">
            {c.title[0]}
            <span className="block text-dim">{c.title[1]}</span>
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-8 border-t border-white/10 pt-8 sm:pt-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={140} className="max-w-md">
            <p className="text-[15px] leading-relaxed text-dim">{c.desc}</p>
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-mute">{c.note}</p>
          </Reveal>

          <Reveal delay={200} className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a href={`mailto:${c.email}`} className="btn btn-light group px-6 py-3.5">
              {c.cta}
              <Arrow className="transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>
            <a
              href={`mailto:${c.email}`}
              className="text-[13px] text-dim underline decoration-white/20 underline-offset-[6px] transition-colors duration-300 hover:text-paper hover:decoration-white/50"
            >
              {c.email}
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
