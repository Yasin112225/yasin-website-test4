import { useI18n } from '../i18n.jsx'
import { Arrow, Reveal, Section, SectionHead } from './ui.jsx'

export default function Projects() {
  const { t } = useI18n()
  const p = t.projects
  const [feature, ...rest] = p.items

  return (
    <Section id="projects" className="border-t border-white/10 py-24 md:py-32">
      <div className="shell">
        <SectionHead
          label={p.label}
          title={p.title}
          desc={p.desc}
          aside={
            <Reveal delay={180} className="hidden md:block">
              <span className="text-[10px] uppercase tracking-[0.22em] text-mute">{p.note}</span>
            </Reveal>
          }
        />

        {/* Feature */}
        <Reveal as="article" className="group relative mt-14 overflow-hidden rounded-[28px] border border-white/10">
          <div className="relative h-[420px] sm:h-[500px] lg:h-[560px]">
            <img
              src={feature.image}
              alt={feature.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-70 grayscale transition-all duration-[1100ms] ease-smooth group-hover:scale-[1.03] group-hover:opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 lg:p-11">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[9.5px] uppercase tracking-[0.22em] text-paper/85 backdrop-blur-sm">
                  {feature.category}
                </span>
                <span className="text-[10px] tracking-[0.22em] text-white/40">{feature.index}</span>
              </div>
              <h3 className="mt-5 max-w-2xl font-display text-[clamp(1.5rem,3.6vw,2.9rem)] leading-[1.08] tracking-tight text-paper">
                {feature.title}
              </h3>
              <div className="mt-4 flex flex-col gap-5 sm:mt-5 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-xl text-[13.5px] leading-relaxed text-dim">{feature.desc}</p>
                <a href="#contact" className="link-quiet shrink-0 text-paper/90">
                  {p.link}
                  <Arrow className="transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Remaining */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <Reveal
              as="article"
              key={project.title}
              delay={i * 90}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-ink-900/60 transition-colors duration-500 hover:border-white/20"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-65 grayscale transition-all duration-[900ms] ease-smooth group-hover:scale-[1.05] group-hover:opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-transparent to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 start-4 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-paper/85 backdrop-blur-sm">
                  {project.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-[16.5px] leading-snug tracking-tight text-paper">
                    {project.title}
                  </h3>
                  <span className="mt-0.5 shrink-0 text-[10px] tracking-[0.2em] text-mute">{project.index}</span>
                </div>
                <p className="mt-2.5 flex-1 text-[12.5px] leading-relaxed text-dim">{project.desc}</p>
                <a href="#contact" className="link-quiet mt-5 text-[11.5px] uppercase tracking-[0.16em]">
                  {p.link}
                  <Arrow className="transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
