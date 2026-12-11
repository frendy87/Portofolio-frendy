import Reveal from './Reveal.jsx'

export default function ListSection({
  id,
  judul,
  eyebrow,
  items,
  compact = false,
}) {
  if (!items.length) return null

  return (
    <section
      id={id}
      className={compact ? '' : 'border-t border-line py-12 sm:py-16'}
    >
      <Reveal>
        <div className="mb-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cu">
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {judul}
          </h2>
        </div>
      </Reveal>
      <div className="grid gap-3">
        {items.map((item, index) => (
          <Reveal key={`${item.t}-${index}`} delay={index * 0.06}>
            <article className="border border-line bg-[#100c0d] px-5 py-5 transition-colors hover:border-cu/60 sm:px-7">
              <div>
                <h3 className="font-display text-lg font-bold sm:text-xl">
                  {item.t}
                </h3>
                <p className="mt-1 text-xs font-bold uppercase leading-5 tracking-[0.08em] text-cu sm:text-sm">
                  {item.w}
                </p>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-mute">
                  {item.d}
                </p>
              </div>
              <span className="mt-4 block font-display text-xs font-bold tracking-[0.16em] text-[#694147]">
                {String(index + 1).padStart(2, '0')}
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
