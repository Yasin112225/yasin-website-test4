import { useI18n } from '../i18n.jsx'
import { Arrow, Eyebrow, Section } from './ui.jsx'

function HeroVisual() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* soft light */}
      <div className="absolute -right-[20%] -top-[18%] h-[70vw] w-[70vw] max-h-[760px] max-w-[760px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.10),rgba(255,255,255,0.02)_42%,transparent_68%)] blur-2xl" />
      <div className="absolute inset-0 grid-lines opacity-30" />

      {/* chrome star */}
      <img
        src="/images/chrome-star.jpg"
        alt=""
        width="1024"
        height="1024"
        loading="eager"
        decoding="async"
        className="absolute -right-28 top-2 w-[360px] max-w-none opacity-35 mix-blend-screen animate-floatSlow sm:right-[-6%] sm:top-10 sm:w-[520px] sm:opacity-55 lg:right-[2%] lg:top-6 lg:w-[620px] lg:opacity-[0.72] xl:w-[680px]"
      />
      <img
        src="/images/chrome-star.jpg"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-10 left-[12%] hidden w-[190px] rotate-[128deg] opacity-[0.35] mix-blend-screen sm:block"
      />

      {/* sparkle outline */}
      <svg
        viewBox="0 0 200 200"
        className="absolute right-[46%] top-[58%] hidden h-24 w-24 text-white/30 lg:block"
        fill="none"
      >
        <path
          d="M100 4c4 44 14 62 34 76-22 6-38 20-44 46-8-26-20-40-42-46 22-10 42-32 52-76Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      {/* bottom fade into page */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent via-ink-950/70 to-ink-950" />
    </div>
  )
}

export default function Hero() {
  const { t } = useI18n()

  return (
    <>
      <Section id="home" className="grain flex min-h-[100svh] flex-col justify-center overflow-hidden pb-4 pt-32 sm:pt-36 lg:pt-40">
        <HeroVisual />
        <div className="shell relative z-10">
          <div className="max-w-3xl">
            <div data-reveal="" className="is-in">
              <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            </div>

            <h1 className="display-xl mt-7 text-paper sm:mt-8">
              <span className="block">{t.hero.title[0]}</span>
              <span className="text-sheen block">{t.hero.title[1]}</span>
            </h1>

            <p className="mt-7 max-w-xl text-[15px] leading-[1.75] text-dim sm:text-base">
              {t.hero.desc}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#ecosystem" className="btn btn-light group w-full sm:w-auto">
                {t.hero.primary}
                <Arrow className="transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>
              <a href="#ecosystem" className="btn btn-ghost w-full sm:w-auto">
                {t.hero.secondary}
              </a>
            </div>

            <p className="mt-10 flex items-center gap-3 text-[10.5px] uppercase tracking-[0.24em] text-mute">
              <span className="h-px w-10 bg-white/20" aria-hidden="true" />
              {t.hero.caption}
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
