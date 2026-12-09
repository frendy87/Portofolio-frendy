import Reveal from './Reveal.jsx'

export default function Skills({ items }) {
  return (
    <section id="skills" className="border-t border-line pt-16 sm:pt-20">
      <Reveal>
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cu">
              Toolkit
            </p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              Skills
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-mute">
            The tools and disciplines I use to turn ideas into working
            prototypes.
          </p>
        </div>
      </Reveal>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((skill, index) => (
          <Reveal key={skill.t} delay={index * 0.06}>
            <article className="group h-full border border-line bg-[#111216] p-5 transition duration-300 hover:-translate-y-1 hover:border-cu/60 hover:bg-[#151619] sm:p-6">
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-sm font-bold text-cu">
                  {skill.nomor}
                </span>
                <span className="rounded-full bg-[#1c1d21] px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-mute">
                  {skill.tag}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold">{skill.t}</h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-mute">
                {skill.d}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
