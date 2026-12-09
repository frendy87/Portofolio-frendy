import Reveal from './Reveal.jsx'

export default function ListSection({ id, judul, eyebrow, items }) {
  if (!items.length) return null

  return (
    <section id={id} className="border-t border-line pt-16 sm:pt-20">
      <Reveal>
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cu">
            {eyebrow}
          </p>
          <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {judul}
          </h2>
        </div>
      </Reveal>
      <div className="grid gap-3">
        {items.map((item, index) => (
          <Reveal key={`${item.t}-${index}`} delay={index * 0.06}>
            <article className="grid gap-3 border-l-[3px] border-cu bg-white/55 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:px-6">
              <div>
                <h3 className="font-display text-xl font-bold">{item.t}</h3>
                <p className="mt-1 text-sm font-medium text-cu">{item.w}</p>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-mute">
                  {item.d}
                </p>
              </div>
              <span className="hidden font-display text-3xl font-bold text-line sm:block">
                0{index + 1}
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
