import { useReveal } from '../hooks/useReveal.js'

/* Section container with the reveal observer attached. */
export function Section({ id, className = '', children, ...rest }) {
  const ref = useReveal()
  return (
    <section id={id} ref={ref} className={`relative ${className}`} {...rest}>
      {children}
    </section>
  )
}

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  return (
    <Tag
      data-reveal=""
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function Eyebrow({ children, className = '' }) {
  return (
    <span className={`eyebrow ${className}`}>
      <span className="eyebrow-dot" aria-hidden="true" />
      {children}
    </span>
  )
}

export function Arrow({ className = '' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`h-3.5 w-3.5 shrink-0 rtl:-scale-x-100 ${className}`}
    >
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SectionHead({ label, title, desc, align = 'start', maxWidth = 'max-w-3xl', aside }) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div className={maxWidth}>
        <Reveal>
          <Eyebrow>{label}</Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="display-lg mt-6 text-paper">
            {title.map((line, i) => (
              <span key={line} className={i > 0 ? 'block text-dim' : 'block'}>
                {line}
              </span>
            ))}
          </h2>
        </Reveal>
        {desc && (
          <Reveal delay={140}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-dim">{desc}</p>
          </Reveal>
        )}
      </div>
      {aside}
    </div>
  )
}
