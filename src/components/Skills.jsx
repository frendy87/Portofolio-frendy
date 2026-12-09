import Reveal from './Reveal.jsx'

export default function Skills({ items, compact = false }) {
  return (
    <section
      id="skills"
      className={compact ? '' : 'border-t border-line py-12 sm:py-16'}
    >
      <Reveal>
        <div className="mb-5">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cu">
              Technical toolkit
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Skills
            </h2>
          </div>
        </div>
      </Reveal>
      <div className="grid gap-2">
        {items.map((skill, index) => (
          <Reveal key={skill.t} delay={index * 0.06}>
            <article className="border border-line bg-[#100c0d] p-4 transition-colors hover:border-cu/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold">{skill.t}</h3>
                <span className="text-[9px] font-bold tracking-[0.1em] text-cu sm:text-[10px]">
                  {skill.tag}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-mute">
                {skill.d}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
